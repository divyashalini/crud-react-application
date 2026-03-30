import React, { useEffect, useState } from 'react';

function Form(props) {
  const { onSubmit, lastAutoId, selected } = props;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  let id = lastAutoId + 1 || 1;

  useEffect(() => {
    setName(selected?.name || '');
    setEmail(selected?.email || '');
    setMobile(selected?.mobile || '');
  }, [selected]);

  const resetData = () => {
    setName('');
    setEmail('');
    setMobile('');
  };

  const submitData = (e) => {
    e.preventDefault();

    let payload = {
      id,
      name,
      email,
      mobile,
    };
    onSubmit(payload);
    resetData();
    //console.log('request payload ', payload);
  };

  return (
    <>
      <form id={'form-submit'}>
        <input
          type="text"
          name="username"
          value={name || ''}
          onChange={(e) => setName(e?.target?.value)}
        />
        <input
          type="email"
          name="useremail"
          value={email || ''}
          onChange={(e) => setEmail(e?.target?.value)}
        />
        <input
          type="number"
          name="usermobile"
          value={mobile || ''}
          onChange={(e) => setMobile(e?.target?.value)}
        />
        <button type="submit" onClick={(e) => submitData(e)}>
          Submit
        </button>
      </form>
    </>
  );
}

export default Form;
