import { STUDENT_ACTIONS } from "./studentActions";

export const Student = ({ name, dispatch, id, isHere }) => {
  return (
    <div>
      <span
        style={{
          textDecoration: isHere ? "line-through" : "none",
          color: isHere ? "gray" : "black",
        }}
        onClick={() => {
          dispatch({ type: STUDENT_ACTIONS.mark, payload: { id } });
        }}
      >
        {name}
      </span>
      <button
        className="btn"
        onClick={() => {
          dispatch({ type: STUDENT_ACTIONS.delete, payload: { id } });
        }}
      >
        삭제
      </button>
    </div>
  );
};
