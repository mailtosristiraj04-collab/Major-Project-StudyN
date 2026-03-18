// import React from 'react'
// import { useSelector } from 'react-redux'
// import { Navigate } from 'react-router-dom'
// import { ROLE_TYPE } from '../../../utils/constants';
// import PageNotAccessible from '../../../pages/PageNotAccessible';

// const PrivateInstructorPage = ({ route }) => {
//   const { token } = useSelector(state => state.auth);
//   const { user } = useSelector(state => state.profile);

//   return token === null
//     ? <Navigate to={'/login'} />
//     : user?.role === ROLE_TYPE.INSTRUCTOR
//       ? route
//       :
//       <PageNotAccessible />
//   // return token ? route : <Navigate to={'/login'} />
// }

// export default PrivateInstructorPage

// import { useSelector } from "react-redux";
// import { Navigate } from "react-router-dom";

// const PrivateInstructorPage = ({ route }) => {
//   const { user } = useSelector(state => state.profile);

//   if (user?.accountType === "Instructor") {
//     return route; // ✅ make sure this is returned
//   } else {
//     return <Navigate to="/" />; // or any fallback
//   }
// };

// export default PrivateInstructorPage;

import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";

const PrivateInstructorPage = ({ route }) => {
  const { user, loading: userLoading } = useSelector((state) => state.profile);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    if (user !== null) {
      setIsChecking(false);
    }
  }, [user]);

  if (isChecking) {
    return null; // Or return a loader component
  }

  if (user?.accountType === "Instructor") {
    return route;
  } else {
    // 🔥 optional: avoid showing toast here if route is just initializing
    return <Navigate to="/" replace />;
  }
};

export default PrivateInstructorPage;
