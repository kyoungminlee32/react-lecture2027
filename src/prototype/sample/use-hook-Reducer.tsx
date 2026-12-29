import { useState, useReducer } from "react";
import { Student } from "./Student";
import { STUDENT_ACTIONS } from "./studentActions";
import "./_button.scss";

const ACTION_TYPES = {
  disposit: "deposit",
  withdraw: "withdraw",
};
const reducer = (state, action) => {
  console.log("reducer가 일을 합니다.", state, action);
  switch (action.type) {
    case ACTION_TYPES.disposit:
      return state + action.payload;
    case ACTION_TYPES.withdraw:
      return state - action.payload;
    default:
      return state;
  }
};

////////////////////////////////////////////////////////

const initialState = {
  count: 0,
  students: [
    // {
    //   id: Date.now(),
    //   name: " james",
    //   isHere: false,
    // },
  ],
};

const reducerStudents = (state, action) => {
  switch (action.type) {
    case STUDENT_ACTIONS.add: {
      const name = action.payload.name;
      const newStudent = {
        id: Date.now(),
        name,
        isHere: false,
      };
      return {
        count: state.count + 1,
        students: [...state.students, newStudent],
      };
    }
    case STUDENT_ACTIONS.delete: {
      return {
        count: state.count - 1,
        students: state.students.filter(
          (student) => student.id !== action.payload.id,
        ),
      };
    }
    case STUDENT_ACTIONS.mark: {
      return {
        count: state.count,
        students: state.students.map((student) => {
          if (student.id === action.payload.id) {
            return { ...student, isHere: !student.isHere };
          }
          return student;
        }),
      };
    }
    default:
      return state;
  }
};

export const UseHookReducer = () => {
  const [number, setNumber] = useState(0);
  const [money, dispatchMoney] = useReducer(reducer, 0);

  ////////////////////////////////////////////////////////
  const [name, setName] = useState("");
  const [studentsInfo, dispatchStudents] = useReducer(
    reducerStudents,
    initialState,
  );

  return (
    <div>
      <h2>useReducer 은행에 오신것을 환영합니다.</h2>
      <p>잔고: {money}원</p>
      <input
        type="number"
        value={number}
        onChange={(e) => setNumber(Number(e.target.value))}
        step="1000"
      />
      <button
        className="btn"
        onClick={() => {
          dispatchMoney({ type: ACTION_TYPES.disposit, payload: number });
        }}
      >
        예금
      </button>
      <button
        className="btn"
        onClick={() => {
          dispatchMoney({ type: ACTION_TYPES.withdraw, payload: number });
        }}
      >
        출금금
      </button>

      <h1>출석부</h1>
      <p>총 학생 수: {studentsInfo.count}</p>
      <input
        type="text"
        placeholder="이름을 입력해주세요"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button
        className="btn"
        onClick={() => {
          if (!name.trim()) return;
          dispatchStudents({ type: STUDENT_ACTIONS.add, payload: { name } });
          setName("");
        }}
      >
        추가
      </button>
      {studentsInfo.students.map((student) => {
        return (
          <Student
            key={student.id}
            id={student.id}
            name={student.name}
            dispatch={dispatchStudents}
            isHere={student.isHere}
          />
        );
      })}
    </div>
  );
};
