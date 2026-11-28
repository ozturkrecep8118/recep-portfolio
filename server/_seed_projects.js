const mysql=require('mysql2/promise');
(async()=>{
 const db=await mysql.createConnection({host:'localhost',user:'root',password:'Admin1234!',database:'recep'});
 const projects=[
  {title:'Çabuk Tedarik',image:null,sort:1,extra:{url:'https://cabuktedarik.com',year:'2025',type:'Kurumsal Web & Tedarik Platformu',desc:'Kullanıcı dostu ön yüz, dinamik içerik/ürün listeleme altyapısı ve veritabanı bağlantıları.',stack:['HTML','CSS','JavaScript','Classic ASP','MySQL'],source:'cv'}},
  {title:'Esmak Makine',image:null,sort:2,extra:{url:'https://esmakmakine.com.tr',year:'2025',type:'Kurumsal Ürün Kataloğu',desc:'Makine/ürün tanıtım sayfaları, yönetim paneli veri akışı ve canlı yayın süreçleri.',stack:['HTML','CSS','JavaScript','Classic ASP','MySQL'],source:'cv'}},
  {title:'Pekintaş',image:null,sort:3,extra:{url:'https://pekintas.com.tr',year:'2025',type:'Kurumsal Web Sitesi',desc:'Kurumsal kimliğe uygun arayüz, dinamik sayfa/ürün modülleri ve veritabanı entegrasyonu.',stack:['HTML','CSS','JavaScript','Classic ASP','MySQL'],source:'cv'}},
  {title:'Recep Sivrikaya Orman Ürünleri',image:null,sort:4,extra:{url:'https://www.recepsivrikaya.com',year:'2018',type:'Kurumsal Web Sitesi',desc:'Siteler listesinden tespit edilen Recep Öztürk katkılı proje.',stack:['Web','Kurumsal','Yayın'],source:'siteler.txt'}}
 ];
 for(const p of projects){
   const [ex]=await db.query('SELECT id FROM projects WHERE title=? AND deleted_at IS NULL',[p.title]);
   if(ex.length) await db.query('UPDATE projects SET sort_order=?,extra=?,active=1 WHERE id=?',[p.sort,JSON.stringify(p.extra),ex[0].id]);
   else await db.query('INSERT INTO projects (title,image,active,sort_order,translations,extra) VALUES (?,?,1,?,?,?)',[p.title,p.image,p.sort,JSON.stringify({}),JSON.stringify(p.extra)]);
 }
 console.log('ok');
 await db.end();
})().catch(e=>{console.error(e);process.exit(1)});
