const Reactivo = {
  value: null,
  listeners: [],
  hasChange: (curr, prev) => curr !== prev,
  update(value){
    this.value = value;
    this.listeners.forEach((listener) => {
      if(this.hasChange(this.value, value)){
        listener(value);
      }
    });
  },
  addListener(listener){this.listeners.push(listener)},
  clone(fn){
    const clone = reactive(fn(this.value));
    this.addListener((value) => {
      clone.update(fn(value));
    })
    return clone
  }
}
export function reactive(value, hasChange){
  return {value, hasChange, ...Reactivo};
}
