import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
let html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
const read=name=>readFileSync(new URL('./src/'+name,import.meta.url),'utf8');
html=html.replace('<link rel="stylesheet" href="src/style.css">',()=>'<style>'+read('style.css')+'</style>');
for(const name of ['core','adapters','app'])html=html.replace(`<script src="src/${name}.js"></script>`,()=>'<script>'+read(name+'.js')+'</script>');
mkdirSync(new URL('./dist/',import.meta.url),{recursive:true});writeFileSync(new URL('./dist/index.html',import.meta.url),html);console.log('Built dist/index.html');
