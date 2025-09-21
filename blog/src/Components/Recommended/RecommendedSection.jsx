import './RecommendedSection.css'
import Frame298 from '../assets/Frame 298.png'

function RecommendedSection() {
  const items = new Array(4).fill(0).map((i) => ({
    id: i,
    img: Frame298,
    title: "NEW DESIGN OF BRANDS ECO-FRIENDLY",
    desc: "Discover quality furniture that reflects your style and makes everyday living more enjoyable",
  }));

  return (
    <div className="recommended-section">
      <h3 className="rec-title">Recommended For You</h3>

      <div className="rec-row">
        {items.map((ele) => (
          <div className="rec-card" key={ele.id}>
            <img src={ele.img} alt={ele.title} />
            <div className="rec-body">
              <h4>{ele.title}</h4>
              <p>{ele.desc}</p>
              <a href="#" className="details">DETAILS</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
export default RecommendedSection;

