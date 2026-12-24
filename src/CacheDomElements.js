export default function CacheDomElements(DOM = document.body) {
  const NODE_LIST = [...DOM.querySelectorAll('[id*="$"]')];
  const ELEMENT_IDs = NODE_LIST.map((_) => _.id);
  if (NODE_LIST.length > new Set(ELEMENT_IDs).size)
    throw Error('Duplicate IDs encountered.');
  return NODE_LIST.reduce(
    (cache, element) => ((cache[element.id.slice(1)] = element), cache),
    {},
  );
}
