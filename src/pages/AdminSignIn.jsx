import { Link, useNavigate } from "react-router-dom";

export default function AdminSignIn() {
  const nav = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    nav("/admin"); // go to admin dashboard
  };

  return (
    <div className="container authLayout">
      {/* Same hero section for visual parity */}
      <section className="hero">
        <h1 className="gradient-title">Swift Blockchain<br/>Soutions</h1>
        <p>
          Ready to energize your life and turn it into earnings? With Move to Earn, your steps hold real value.
          Simply walk, run, or exercise to earn. Each step matters.
        </p>
        <div className="cta">
          <button className="btn-outline">About Us</button>
          <button className="btn-outline">Contact Us</button>
        </div>
      </section>

      {/* Admin sign-in card */}
      <section>
        <div className="card">
          <h3>Admin Sign in</h3>
          <form onSubmit={submit}>
            <div className="formRow">
              <input className="input" placeholder="Enter Username" />
              <input className="input" type="password" placeholder="Password" />
              <select className="input" defaultValue="">
                <option value="" disabled>Select Organization</option>
                <option>Org One</option>
                <option>Org Two</option>
              </select>
            </div>

            <div className="rowSplit">
              <span></span>
              <Link to="#">Recover Password ?</Link>
            </div>

            <div className="formRow">
              <button className="btn-primary" type="submit">Sign In</button>
            </div>

            <div className="divider">Or Continue with</div>
            <div className="socials">
              <div className="social">G</div>
              <div className="social">X</div>
              <div className="social">f</div>
              <div className="social"></div>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
