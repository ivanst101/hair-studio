export default function Footer() {
  return (
    <footer
      id="contact"
      className="grid mt-4 py-4 items-center gap-1 border-t-2 border-card-border lg:grid-cols-3"
    >
      <div className="col-span-1">
        <h4>Kastrel Hair Studio</h4>
        <p>418 Mercer St, Suite 2B · Portland, OR</p>
      </div>
      <div className="col-span-1">
        <p className="hidden md:block uppercase">Studio hours</p>
        <p>Tue – Sat · 9:00 AM – 7:00 PM</p>
      </div>
      <div className="col-span-1">
        <p className="hidden md:block">Desk</p>
        <a className="text-primary" href="tel:5035550194">
          (503) 555-0194
        </a>
      </div>
    </footer>
  );
}
