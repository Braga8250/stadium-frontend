import React from 'react';

const context = {
  setUsers: () => {},
  countUsers: 0,
};

export const UsersContext = React.createContext(context);