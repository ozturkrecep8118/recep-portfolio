const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
const fs = require('fs');
(async () => {
  const db = await mysql.createConnection({host:'localhost',user:'root',password:'Admin1234!',multipleStatements:true,charset:'utf8mb4'});
  const schema = fs.readFileSync('C:/Users/PC/Desktop/kişisel web sitesi/panel template/server/config/schema.sql','utf8');
  const sql = schema.replace(/cork_admin/g,'recep');
  await db.query(sql);
  await db.changeUser({database:'recep'});
  const hash = await bcrypt.hash('Recep123!', 10);
  await db.query("UPDATE users SET first_name='Recep',last_name='Öztürk',username='recep',email='ozturkrecep8118@gmail.com',phone='05345206939',password_hash=?,avatar='/uploads/recep-photo.jpeg' WHERE username='admin'",[hash]);
  await db.query("UPDATE site_settings SET key_value='Recep Öztürk | Bilgisayar Mühendisi' WHERE key_name='site_title'");
  await db.query("UPDATE site_settings SET key_value='Web geliştirici, yaratıcı dijital deneyimler ve modern yazılım çözümleri.' WHERE key_name='site_description'");
  await db.query("UPDATE site_settings SET key_value='Kodla. Tasarla. Yayınla.' WHERE key_name='site_slogan'");
  const extras=[['hero_title','Merhaba, ben Recep Öztürk','hero'],['hero_subtitle','Bilgisayar Mühendisi & Full-Stack Web Developer','hero'],['about_text','Yaklaşık 2 yıllık ajans ve kurumsal proje deneyimine sahip, HTML, CSS, JavaScript, Classic ASP ve MySQL teknolojileriyle uçtan uca web uygulamaları geliştirip yayına alan bir Bilgisayar Mühendisiyim.','about'],['location','Düzce, Türkiye','contact'],['linkedin','https://linkedin.com/in/recep-öztürk-340aa4285','contact'],['github','https://github.com/ozturkrecep8118','contact'],['email','ozturkrecep8118@gmail.com','contact'],['phone','0534 520 69 39','contact']];
  for(const [k,v,g] of extras){ await db.query("INSERT INTO site_settings (key_name,key_value,group_name) VALUES (?,?,?) ON DUPLICATE KEY UPDATE key_value=VALUES(key_value)",[k,v,g]); }
  await db.query("DELETE FROM social_media");
  await db.query("INSERT INTO social_media (platform,url,sort_order,status) VALUES ('linkedin','https://linkedin.com/in/recep-öztürk-340aa4285',1,1),('github','https://github.com/ozturkrecep8118',2,1),('email','mailto:ozturkrecep8118@gmail.com',3,1)");
  console.log('seeded');
  await db.end();
})().catch(e=>{console.error(e); process.exit(1);});
