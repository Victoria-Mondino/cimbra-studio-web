"use client";

/**
 * Mini "bus" de eventos para coordinar el Loader con el reveal del Hero.
 * El Loader llama a markIntroDone() al terminar y el Hero se suscribe con onIntroDone().
 * Si el Hero se monta después de que terminó el loader, el callback se ejecuta al instante.
 */
type Listener = () => void;

let done = false;
const listeners = new Set<Listener>();

export function markIntroDone() {
  if (done) return;
  done = true;
  listeners.forEach((l) => l());
  listeners.clear();
}

export function onIntroDone(listener: Listener) {
  if (done) {
    listener();
    return () => {};
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
