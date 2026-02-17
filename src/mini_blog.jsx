import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useParams,
} from "react-router-dom";

// Sample Blog Data
const posts = [
  {
    id: 1,
    title: "Getting Started with React",
    content:
      "React is a powerful JavaScript library for building user interfaces. It uses components and hooks to manage UI efficiently.",
  },
  {
    id: 2,
    title: "Understanding useState",
    content:
      "The useState hook allows you to add state to functional components. It returns a state value and a function to update it.",
  },
  {
    id: 3,
    title: "Why Use React Router?",
    content:
      "React Router enables navigation between different components without refreshing the page. It creates single-page applications easily.",
  },
];

// 🏠 Home Page
function Home() {
  return (
    <div style={styles.container}>
      <h2>Mini Blog</h2>

      {posts.map((post) => (
        <div key={post.id} style={styles.card}>
          <h3>{post.title}</h3>
          <Link to={`/post/${post.id}`} style={styles.link}>
            Read More →
          </Link>
        </div>
      ))}
    </div>
  );
}

// 📄 Post Page
function Post() {
  const { id } = useParams();
  const post = posts.find((p) => p.id === parseInt(id));

  if (!post) {
    return (
      <div style={styles.container}>
        <h2>Post Not Found</h2>
        <Link to="/" style={styles.link}>Back to Home</Link>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h2>{post.title}</h2>
      <p>{post.content}</p>
      <Link to="/" style={styles.link}>⬅ Back to Home</Link>
    </div>
  );
}

// 🌍 Main App
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/post/:id" element={<Post />} />
      </Routes>
    </BrowserRouter>
  );
}

// 🎨 Simple Styles
const styles = {
  container: {
    textAlign: "center",
    marginTop: "40px",
  },
  card: {
    border: "1px solid #ccc",
    padding: "15px",
    margin: "15px auto",
    width: "300px",
    borderRadius: "8px",
  },
  link: {
    textDecoration: "none",
    color: "blue",
  },
};
