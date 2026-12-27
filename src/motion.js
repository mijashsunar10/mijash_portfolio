// Animations are on unless the visitor turns them off with the button in the bottom bar.
export const still = localStorage.getItem('motion') === 'off';
document.documentElement.dataset.motion = still ? 'off' : 'on';

export const toggleMotion = () => {
  localStorage.setItem('motion', still ? 'on' : 'off');
  window.location.reload();
};
