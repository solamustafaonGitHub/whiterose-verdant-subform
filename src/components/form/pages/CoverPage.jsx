import "../../../styles/cover.css";
import "../../../styles/a4.css";


export default function CoverPage({ onNext }) {
  return (
    <div className="a4-page cover">

      {/* Image Section */}
      <div className="cover-image">
        <img src="/verdant_coverImage.png" alt="Verdant Estate Entrance"/>
      </div>

      {/* Bottom Brand Panel */}
      <div className="cover-footer">
        <div className="logo-box">
          <img src="/VerdantEstateBungalow2.png" alt="White Rose Verdant Estate"/>
        </div>
      </div>

    </div>
  );
}
