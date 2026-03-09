import React from "react";

function StudentStatus(props) {
  return (
    <div>
      {props.isStudent ? <h3>Student</h3> : <h3>Not a Student</h3>}
    </div>
  );
}

export default StudentStatus;