import React, { useEffect, useState } from 'react';

function TableView(props) {
  const { data, setClickEdit, setClickDelete } = props;
  // console.log('data', data);

  const onEditClick = (id) => {
    setClickEdit(id);
  };

  const onDeleteClick = (id) => {
    console.log('id ', id);
    setClickDelete(id);
  };

  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Number</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {data &&
          data.map((item, key) => {
            return (
              <tr id={key} key={item.id}>
                <td>{item.name}</td>
                <td>{item.email}</td>
                <td>{item.mobile}</td>
                <td>
                  <button id={item.id} onClick={() => onEditClick(item.id)}>
                    Edit
                  </button>
                  <button id={item.id} onClick={() => onDeleteClick(item.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
      </tbody>
    </table>
  );
}

export default TableView;
