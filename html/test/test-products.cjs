// Chạy từ thư mục gốc: node --test html/test/test-products.cjs
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const context = vm.createContext({console, window: {}, document: {dispatchEvent() {}}, CustomEvent: class {}});
context.window = context;
const storage = new Map();
context.localStorage = { getItem: k => storage.get(k) ?? null, setItem: (k,v) => storage.set(k,v) };
for (const path of ['js/data/products.data.js','js/data/categories.data.js','js/modules/products.js','js/core/storage.js','js/modules/cart.js']) vm.runInContext(fs.readFileSync(path,'utf8'),context);
test('40 sản phẩm, 8 danh mục, ID và slug duy nhất, đúng giá và đường dẫn ảnh', () => {
  const { products, categories } = context.SV_DATA;
  assert.equal(products.length,40); assert.equal(categories.length,8);
  for (const key of ['id', 'slug']) {
    assert.ok(categories.every(category => typeof category[key] === 'string' && category[key].trim()));
    assert.equal(new Set(categories.map(category => category[key])).size, categories.length);
    assert.ok(products.every(product => typeof product[key] === 'string' && product[key].trim()));
  }
  for (const key of ['id','slug']) assert.equal(new Set(products.map(p=>p[key])).size,40);
  const discounted = products.filter(product => product.salePrice !== null);
  assert.ok(discounted.length >= 16, `Cần ít nhất 16 món giảm giá, hiện có ${discounted.length}`);
  const outOfStock = Array.from(products.filter(product => product.stock === 0), product => product.id);
  assert.deepEqual(outOfStock.sort(), ['SP003', 'SP027']);
  for (const c of categories) assert.ok(products.filter(p=>p.category===c.id).length>=4);
  for (const p of products) {
    assert.ok(categories.some(c=>c.id===p.category));
    assert.ok(p.price>0 && Number.isInteger(p.price));
    assert.ok(p.salePrice===null || (p.salePrice>0 && p.salePrice<p.price));
    assert.ok(Array.isArray(p.images) && p.images.length > 0, `${p.id} thiếu ảnh`);
    for (const src of p.images) assert.ok(typeof src === 'string' && fs.existsSync(src), src);
  }
});
test('API async, tìm theo mã/slug/danh mục, tìm tên/thương hiệu/nhãn và bản sao độc lập', async () => {
  const api = context.Products;
  const all = await api.load();
  assert.equal((await api.getById('SP001')).id,'SP001');
  assert.equal((await api.getBySlug(all[0].slug)).id,'SP001');
  assert.equal(await api.getById('khong-co'),null);
  assert.equal(await api.getBySlug('khong-co'),null);
  assert.ok((await api.search('BÚT')).length>=5);
  assert.ok((await api.search('  BUT  ')).some(product => product.id === 'SP001'));
  assert.ok((await api.search('diem 10')).some(product => product.id === 'SP003'));
  assert.ok((await api.search('  thien   LONG  ')).some(product => product.id === 'SP001'));
  assert.ok((await api.search('deli')).length>0);
  assert.equal((await api.search('')).length,40);
  assert.equal((await api.search('khong-ton-tai')).length,0);
  assert.equal((await api.getCategories()).length,8);
  assert.ok((await api.getByCategory('so-vo')).every(p=>p.category==='so-vo'));
  const related = await api.related('SP001');
  assert.equal(related.length,4); assert.ok(related.every(p=>p.id!=='SP001' && p.category==='but-viet'));
  assert.equal((await api.related('SP001',0)).length,0);
  assert.equal((await api.related('missing')).length,0);
  all[0].name='changed'; all[0].images.push('changed');
  assert.notEqual((await api.getById('SP001')).name,'changed');
  assert.equal((await api.getById('SP001')).images.length,3);
});
test('Dữ liệu tích hợp Cart: màu, cộng dồn, vượt tồn, hết hàng và giá sale', async () => {
  const cart = context.Cart;
  assert.equal((await cart.add('SP001',2,'xanh')).ok,true);
  assert.equal((await cart.add('SP001',1,'xanh')).ok,true);
  assert.equal(cart.count(),3);
  assert.equal(await cart.subtotal(),12000);
  assert.equal((await cart.add('SP001',10000,'xanh')).ok,false);
  assert.equal((await cart.add('SP001',1,'mau-sai')).ok,false);
  assert.equal((await cart.add('SP003',1,'')).ok,false);
  assert.equal((await cart.add('SP027', 1, '')).ok, false);
  assert.equal((await cart.add('SP002',1,'')).ok,true);
  assert.equal(cart.get().find(p=>p.id==='SP002').color,'');
});
