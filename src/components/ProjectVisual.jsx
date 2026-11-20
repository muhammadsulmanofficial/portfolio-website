export default function ProjectVisual({ type, label }) {
  return (
    <div className={`project-visual visual-${type}`}>
      <div className="visual-top"><span /><span /><span /><small>{label}</small></div>

      {type === 'agency' && (
        <div className="agency-mock">
          <div className="mock-nav">A<span>gency.</span><i>Work　 About　 Contact</i></div>
          <div className="mock-copy"><b>We build<br /><em>digital</em> things.</b><span>Ideas into experiences.</span><div className="mock-pill">Explore work ↗</div></div>
          <div className="mock-orb" />
        </div>
      )}

      {type === 'todo' && (
        <div className="todo-mock">
          <div className="todo-title">Today <span>＋</span></div>
          <div className="todo-sub">Your focus, one task at a time.</div>
          {['Design new homepage', 'Review project updates', 'Plan the next sprint'].map((task, index) => (
            <div className="todo-line" key={task}><i>{index === 0 ? '✓' : ''}</i><span>{task}</span></div>
          ))}
        </div>
      )}

      {type === 'shop' && (
        <div className="shop-mock">
          <div className="shop-nav">SHOPPER <span>⌕　♡　Bag (0)</span></div>
          <div className="shop-body"><div><small>NEW COLLECTION</small><b>Everyday<br />essentials.</b><span>Discover the edit →</span></div><div className="shop-product"><div className="product-shape" /></div></div>
        </div>
      )}

      {type === 'nexcent' && (
        <div className="nex-mock">
          <div className="nex-nav">Nexcent <span>Home　 Services　 About　 Contact</span></div>
          <div className="nex-main"><div><b>Lessons and insights<br /><em>from 8 years</em></b><small>Where to grow your business as a photographer</small><i>Register</i></div><div className="nex-art"><div className="nex-circle" /><div className="nex-person" /></div></div>
        </div>
      )}

      {type === 'light' && (
        <div className="light-mock">
          <div className="light-sidebar"><b>◈ lightcode</b><i /><i /><i /><i /></div>
          <div className="light-main"><small>DESIGN / DEVELOPMENT</small><b>Build something<br /><em>meaningful.</em></b><span>Thoughtful digital experiences.</span><div className="light-bars"><i /><i /><i /></div></div>
        </div>
      )}

      {type === 'forum' && (
        <div className="forum-mock">
          <div className="forum-nav">Discuss<span>Categories　 Latest　 Login</span></div>
          <div className="forum-main"><small>COMMUNITY / DISCUSSIONS</small><b>Find answers.<br /><em>Share knowledge.</em></b><div className="forum-search">Search discussions...　⌕</div><div className="forum-tags"># Technology　 # Programming　 # General</div></div>
        </div>
      )}
    </div>
  )
}
