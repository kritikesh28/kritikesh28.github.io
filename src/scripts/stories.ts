// Full stories: the tap-to-answer quiz at the end of a page. Nothing is saved or sent anywhere. Guide: docs/21-full-stories.md
import { onPage } from './page';

onPage(() => {
  document.querySelectorAll<HTMLElement>('[data-quiz] .s-qz').forEach((item) => {
    const right = Number(item.dataset.answer);
    const why = item.querySelector<HTMLElement>('.s-qz-why');
    item.querySelectorAll<HTMLButtonElement>('button[data-opt]').forEach((b) => {
      b.addEventListener('click', () => {
        if (item.classList.contains('right') || item.classList.contains('wrong')) return;
        const ok = Number(b.dataset.opt) === right;
        item.classList.add(ok ? 'right' : 'wrong');
        b.classList.add(ok ? 'ok' : 'no');
        item.querySelector<HTMLButtonElement>(`button[data-opt="${right}"]`)?.classList.add('ok');
        if (why) why.hidden = false;
      });
    });
  });
});
