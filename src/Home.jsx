import { services } from "../data/services";

export default function Home() {
  const total = services.reduce(
    (sum, service) => sum + service.price,
    0
  );

  return (
    <div>
      <section className="hero">
        <div className="hero-content">
          <span>PREMIUM AUTOMOTIVE CARE</span>

          <h1>
            Your Car Deserves
            <br />
            The Best Care.
          </h1>

          <p>
            Professional car servicing, detailing,
            inspection and repair — all in one place.
          </p>

          <div className="hero-buttons">
            <a href="#services">
              Explore Services
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <span>OUR SERVICES</span>
            <h2>Everything Your Car Needs</h2>
          </div>

          <p>
            {services.length}+ professional services
          </p>
        </div>

        <div
          className="service-grid"
          id="services"
        >
          {services.map((service) => (
            <div className="service-card" key={service.id}>
              <div className="service-image">
                <img
                  src={service.image}
                  alt={service.name}
                />
              </div>

              <div className="service-body">
                <h3>{service.name}</h3>

                <p>{service.description}</p>

                <div className="service-footer">
                  <strong>
                    ₹{service.price.toLocaleString("en-IN")}
                  </strong>

                  <button
                    onClick={() => {
                      window.location.href =
                        "/dashboard/passenger-id";
                    }}
                  >
                    SELECT
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}