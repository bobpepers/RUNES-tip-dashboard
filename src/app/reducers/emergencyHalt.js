import {
  FETCH_EMERGENCYHALT_SUCCESS,
  FETCH_EMERGENCYHALT_FAIL,
} from '../actions/types/index';

const initialState = {
  data: null,
  error: null,
};

export default (state = initialState, action) => {
  switch (action.type) {
  case FETCH_EMERGENCYHALT_SUCCESS:
    return {
      ...state,
      data: action.payload,
      error: null,
    };
  case FETCH_EMERGENCYHALT_FAIL:
    return {
      ...state,
      error: action.payload,
    };
  default:
    return state;
  }
};
