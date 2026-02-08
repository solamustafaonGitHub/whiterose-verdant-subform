export default function PageFooter({pageNumber, totalPages}) {
  const year = new Date().getFullYear();

  return (
    <div className="page-footer">
      <div className="footer-meta">Copyright © {year}. The Verdant Estate  by Whiterose· Aiyetoro Government Scheme, Ibeju-Lekki, Lagos State, Nigeria.</div>
      <div className="footer-page">Page {pageNumber} of {totalPages}</div>
    </div>
  );
  
}
