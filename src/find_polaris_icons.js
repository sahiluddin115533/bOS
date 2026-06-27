import * as icons from '@shopify/polaris-icons';
const keys = Object.keys(icons);
const keywords = ['Home', 'Analytics', 'Chart', 'Order', 'Package', 'Delivery', 'Truck', 'Cart', 'Receipt', 'Store', 'Person', 'Profile', 'Calendar', 'Money', 'Chat', 'Magic', 'Shield', 'Mobile', 'Note', 'Settings', 'Archive'];

keywords.forEach(kw => {
  const matches = keys.filter(k => k.toLowerCase().includes(kw.toLowerCase()));
  console.log(kw, ':', matches.join(', '));
});
