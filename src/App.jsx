import React, { Component } from "react";
import Heading from "./components/Heading";
import Paragraph from "./components/Paragraph";
import ImageComp from "./components/ImageComp";
import ListComp from "./components/ListComp";
import TableComp from "./components/TableComp";

class App extends Component {
  render() {
    return (
      <div style={{ padding: "20px" }}>
        <Heading />
        <Paragraph />
        <ImageComp />
        <ListComp />
        <TableComp />
      </div>
    );
  }
}

export default App;
