
import Heading from "./Heading";
import About from "./About";

export default function App() {
  return (
    <div>
      <Heading />
      <About 
        title="About React" 
        content="React is a JavaScript library for building user interfaces." 
      />
      <About 
        title="Why Learn React" 
        content="React is fast, popular, and used by many companies to build scalable apps." 
      />
    </div>
  );
}
