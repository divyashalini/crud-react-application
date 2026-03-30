import { useEffect, useState } from 'react';
import './App.css';
import TableView from './tableView';
import Form from './form';

function App() {
  const [rows, setRows] = useState([]);
  const [selecteRows, setSelectedRows] = useState(null);
  const [clickEdit, setClickEdit] = useState(0);
  const [clickDelete, setClickDelete] = useState(0);

  useEffect(() => {
    if (clickEdit != 0) {
      const selected = clickEdit > 0 ? rows.find((m) => m.id == clickEdit) : {};
      setSelectedRows(selected || {});
    }
    if (clickDelete != 0) {
      setRows((prev) => prev.filter((m) => m.id != clickDelete));
      setClickDelete(0);
    }
  }, [clickEdit, clickDelete, rows]);

  const onSubmit = (payload) => {
    if (clickEdit == 0 && clickDelete == 0) {
      // console.log(' yes add');
      setRows((prev) => [...prev, payload]);
      setSelectedRows({});
    } else if (clickEdit != 0) {
      // console.log('yes edit');
      payload.id = clickEdit;

      setRows((prev) =>
        prev.map((item) =>
          item.id == clickEdit ? { ...payload, id: clickEdit } : item
        )
      );
      setClickEdit(0);
      setSelectedRows({});
    }
  };

  return (
    <>
      <Form
        onSubmit={onSubmit}
        lastAutoId={rows?.length}
        selected={selecteRows}
      />
      <TableView
        data={rows}
        setClickEdit={setClickEdit}
        setClickDelete={setClickDelete}
      />
    </>
  );
}

export default App;
