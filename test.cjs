const assert=require('node:assert/strict')
const s=require('fs').readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]
new Function(s)
const {parse,csv}=new Function(s.slice(s.indexOf('function parse'),s.indexOf('let data='))+s.slice(s.indexOf('function csv'),s.indexOf("$('exportBtn').onclick"))+';return {parse,csv}')()
const rows=[['id','text'],['001','a,b'],['2','"x"\ny'],['3','']]
assert.deepEqual(parse(csv(rows)),rows)
for(const d of [';',',','\t'])assert.deepEqual(parse('id'+d+'x\n001'+d+'a'),[['id','x'],['001','a']])
assert.throws(()=>parse('a,b\n1'))
assert.throws(()=>parse('a,b\n1,"abc'))
assert.equal(csv([['=1','-12']],true),'"\'=1","-12"')
assert.equal(parse('a,b\n'+'1,2\n'.repeat(50000)).length,50001)
console.log('8 checks passed')
