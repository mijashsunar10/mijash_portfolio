// Tilts its content towards the mouse. Touch and reduced-motion users see it flat.
const Tilt = ({ className = '', children }) => {
  const move = (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--tilt-y', `${((e.clientX - r.left) / r.width - 0.5) * 9}deg`);
    e.currentTarget.style.setProperty('--tilt-x', `${((e.clientY - r.top) / r.height - 0.5) * -9}deg`);
  };
  const leave = (e) => {
    e.currentTarget.style.removeProperty('--tilt-x');
    e.currentTarget.style.removeProperty('--tilt-y');
  };
  return (
    <div className={`tilt ${className}`} onPointerMove={move} onPointerLeave={leave}>
      <div className="tilt-inner">{children}</div>
    </div>
  );
};

export default Tilt;
