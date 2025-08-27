import PostCard from "../components/PostCard";
import { useSearchParams } from "react-router";
const posts = [
  {
    id: 1,
    title: "Introduction to React",
    content: "React is a JavaScript library for building user interfaces.",
  },
  {
    id: 2,
    title: "Understanding Props and State",
    content:
      "Props are inputs to components, and state is managed within the component.",
  },
  {
    id: 3,
    title: "React Router Basics",
    content:
      "React Router allows you to handle navigation and routing in React apps.",
  },
  {
    id: 4,
    title: "Hooks in React",
    content:
      "Hooks let you use state and lifecycle features without writing classes.",
  },
  {
    id: 5,
    title: "Conditional Rendering",
    content:
      "Render different UI based on conditions using if or ternary operators.",
  },
  {
    id: 6,
    title: "Lists and Keys",
    content: "Keys help React identify which items have changed in a list.",
  },
  {
    id: 7,
    title: "Forms in React",
    content: "Controlled components give you control over form inputs.",
  },
  {
    id: 8,
    title: "React Context",
    content: "Context lets you pass data without prop drilling.",
  },
  {
    id: 9,
    title: "React Performance",
    content: "Memoization and lazy loading can help optimize your React app.",
  },
  {
    id: 10,
    title: "Error Boundaries",
    content: "Error boundaries catch JavaScript errors in the component tree.",
  },
  {
    id: 11,
    title: "React Suspense",
    content:
      "Suspense lets you display a fallback while waiting for lazy components.",
  },
  {
    id: 12,
    title: "React Portals",
    content:
      "Portals let you render children into a DOM node outside the parent.",
  },
  {
    id: 13,
    title: "React StrictMode",
    content:
      "StrictMode is a tool for highlighting potential problems in React apps.",
  },
  {
    id: 14,
    title: "React Testing",
    content:
      "React Testing Library helps you write UI tests focusing on user behavior.",
  },
  {
    id: 15,
    title: "React and APIs",
    content:
      "You can fetch external data in React using fetch or axios in useEffect.",
  },
];

export default function PostSearch() {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get("q") || "";

  const filterPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(searchQuery.toLowerCase())
  );
  function handleSearch(e) {
    e.preventDefault();
    setSearchParams({ q: e.target.search.value });
  }

  return (
    <div className="mx-auto max-w-4xl p-6">
      <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
        Search Functionality Using URL Search Params
      </h1>
      {/* search input & search Button */}
      <form onSubmit={handleSearch} className="flex items-center my-6 gap-4">
        <input
          defaultValue={searchQuery}
          type="text"
          name="search"
          id="search"
          placeholder="Search here..."
          className="flex-1 px-4 py-2 border border-gray-200 rounded-lg shadow-sm focus:outline-none"
        />
        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-600 transition text-white px-6 py-2 rounded-lg shadow-sm"
        >
          {" "}
          Search
        </button>
      </form>

      <div className="space-y-4">
        {filterPosts.length > 0 ? (
          filterPosts.map((post) => <PostCard key={post.id} post={post} />)
        ) : (
          <p className="text-center text-gray-700 font-bold text-xl">
            No Data Found
          </p>
        )}
      </div>
    </div>
  );
}
