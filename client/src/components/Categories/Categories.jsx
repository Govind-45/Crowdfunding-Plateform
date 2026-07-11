import "./Categories.css";
import {
  FaGraduationCap,
  FaHeartbeat,
  FaRocket,
  FaLeaf,
  FaPaw,
  FaHome,
} from "react-icons/fa";

const categories = [
  {
    icon: <FaGraduationCap />,
    title: "Education",
  },
  {
    icon: <FaHeartbeat />,
    title: "Medical",
  },
  {
    icon: <FaRocket />,
    title: "Startup",
  },
  {
    icon: <FaLeaf />,
    title: "Environment",
  },
  {
    icon: <FaPaw />,
    title: "Animal Welfare",
  },
  {
    icon: <FaHome />,
    title: "Disaster Relief",
  },
];

function Categories() {
  return (
    <section className="categories">

      <div className="container">

        <h2>Browse By Category</h2>

        <p>
          Discover campaigns from different categories and
          support the causes that matter most to you.
        </p>

        <div className="category-grid">

          {categories.map((item, index) => (

            <div className="category-card" key={index}>

              <div className="category-icon">
                {item.icon}
              </div>

              <h3>{item.title}</h3>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Categories;