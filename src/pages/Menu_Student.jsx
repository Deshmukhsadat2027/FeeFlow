import React, { useState } from 'react'
import Add_Edit from '../components/Add_Edit'
import Studentlist from '../components/Studentlist'

const Menu_Student = () => {

  const [selectStudent, setselectStudent] = useState(null);

  const [isEdit, setisEdit] = useState(false);
  
  return (
    <div>
      <Studentlist setselectStudent={setselectStudent} setisEdit={setisEdit} />
      <Add_Edit selectStudent={selectStudent} isEdit={isEdit} setisEdit={setisEdit} />
    </div>
  )
}

export default Menu_Student