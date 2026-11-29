const Crash = () => {
  // Throws an error to test the Error Boundary component
  throw new Error("database password is wrong");
};

export default Crash;
