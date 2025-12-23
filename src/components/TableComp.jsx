import React, { Component } from "react";

class TableComp extends Component {
  render() {
    return (
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Ali</td>
            <td>Developer</td>
          </tr>
          <tr>
            <td>Sara</td>
            <td>Designer</td>
          </tr>
        </tbody>
      </table>
    );
  }
}

export default TableComp;
