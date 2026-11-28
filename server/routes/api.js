import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import pool from '../db/pool.js';

const router = Router();

const auth = (req,res,next)=>{
  const h=req.headers.authorization||'';
  const token=h.startsWith('Bearer ')?h.slice(7):null;
  if(!token) return res.status(401).json({error:'Unauthorized'});
  try{ req.user=jwt.verify(token, process.env.JWT_SECRET||'secret'); next(); }catch{ return res.status(401).json({error:'Invalid token'}); }
};

router.post('/auth/login', async (req,res)=>{
  const {username,password}=req.body||{};
  const [rows]=await pool.query('SELECT * FROM users WHERE (username=? OR email=?) AND deleted_at IS NULL AND status=1 LIMIT 1',[username,username]);
  if(!rows.length) return res.status(401).json({error:'Geçersiz bilgiler'});
  const u=rows[0];
  const ok = await bcrypt.compare(password, u.password_hash);
  if(!ok) return res.status(401).json({error:'Geçersiz bilgiler'});
  const token = jwt.sign({id:u.id,username:u.username,role_id:u.role_id}, process.env.JWT_SECRET||'secret', {expiresIn:'7d'});
  res.json({token, user:{id:u.id,first_name:u.first_name,last_name:u.last_name,username:u.username,email:u.email,avatar:u.avatar}});
});

router.get('/profile', async (_,res)=>{
  const [[user]] = await pool.query("SELECT id,first_name,last_name,username,email,phone,avatar,status FROM users WHERE username='recep' LIMIT 1");
  const [settingsRows] = await pool.query("SELECT key_name,key_value,group_name FROM site_settings");
  const settings = settingsRows.reduce((a,r)=>{(a[r.group_name]=a[r.group_name]||{})[r.key_name]=r.key_value; return a;},{});
  const [social] = await pool.query("SELECT platform,url,sort_order,status FROM social_media WHERE status=1 ORDER BY sort_order,id");
  res.json({user, settings, social});
});

router.get('/projects', async (_,res)=>{
  const [rows]=await pool.query("SELECT id,title,image,sort_order,active,translations,extra,created_at FROM projects WHERE deleted_at IS NULL AND active=1 ORDER BY sort_order ASC, id DESC");
  res.json(rows.map(r=>({ ...r, translations: safeJson(r.translations), extra: safeJson(r.extra)}))));
});

router.get('/site', async (_,res)=>{
  const [settingsRows] = await pool.query("SELECT key_name,key_value,group_name FROM site_settings");
  const settings = settingsRows.reduce((a,r)=>{(a[r.group_name]=a[r.group_name]||{})[r.key_name]=r.key_value; return a;},{});
  const [[user]] = await pool.query("SELECT first_name,last_name,email,phone,avatar FROM users WHERE username='recep' LIMIT 1");
  const [social] = await pool.query("SELECT platform,url FROM social_media WHERE status=1 ORDER BY sort_order,id");
  const [projects]=await pool.query("SELECT id,title,image,sort_order,translations,extra FROM projects WHERE deleted_at IS NULL AND active=1 ORDER BY sort_order ASC,id DESC");
  res.json({settings,user,social,projects:projects.map(r=>({...r,translations:safeJson(r.translations),extra:safeJson(r.extra)}))});
});

router.post('/contact', async (req,res)=>{
  const {full_name,email,phone,subject,message}=req.body||{};
  if(!full_name || !message) return res.status(400).json({error:'Ad ve mesaj zorunlu'});
  await pool.query("INSERT INTO contact_messages (form_type,full_name,email,phone,subject,message,ip_address,is_read,is_archived) VALUES ('portfolio',?,?,?,?,?,?,0,0)",[full_name,email||null,phone||null,subject||'Portfolyo İletişim',message,req.ip||null]);
  res.json({ok:true});
});

// admin-ish CRUD for projects
router.get('/admin/projects', auth, async (_,res)=>{
  const [rows]=await pool.query("SELECT * FROM projects WHERE deleted_at IS NULL ORDER BY sort_order ASC,id DESC");
  res.json(rows.map(r=>({...r,translations:safeJson(r.translations),extra:safeJson(r.extra)})));
});
router.post('/admin/projects', auth, async (req,res)=>{
  const {title,image,active=1,sort_order=0,translations={},extra={}}=req.body||{};
  const [r]=await pool.query("INSERT INTO projects (title,image,active,sort_order,translations,extra) VALUES (?,?,?,?,?,?)",[title,image||null,active?1:0,sort_order,JSON.stringify(translations),JSON.stringify(extra)]);
  res.json({id:r.insertId});
});
router.put('/admin/projects/:id', auth, async (req,res)=>{
  const {title,image,active=1,sort_order=0,translations={},extra={}}=req.body||{};
  await pool.query("UPDATE projects SET title=?,image=?,active=?,sort_order=?,translations=?,extra=? WHERE id=?",[title,image||null,active?1:0,sort_order,JSON.stringify(translations),JSON.stringify(extra),req.params.id]);
  res.json({ok:true});
});
router.delete('/admin/projects/:id', auth, async (req,res)=>{
  await pool.query("UPDATE projects SET deleted_at=NOW() WHERE id=?", [req.params.id]);
  res.json({ok:true});
});

router.get('/admin/messages', auth, async (_,res)=>{
  const [rows]=await pool.query("SELECT * FROM contact_messages ORDER BY created_at DESC LIMIT 100");
  res.json(rows);
});

function safeJson(v){ if(!v) return {}; if(typeof v==='object') return v; try{return JSON.parse(v)}catch{return {}} }
export default router;
