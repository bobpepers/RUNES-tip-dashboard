import axios from '../axios';
import {
  FETCH_EMERGENCYHALT_SUCCESS,
  FETCH_EMERGENCYHALT_FAIL,
} from './types/index';
import { notistackErrorAdd } from './helpers/notistackError';

export function fetchEmergencyHalt() {
  return function (dispatch, getState) {
    const { currentProject } = getState().selectedProject;
    axios.post(`${window.myConfig.apiUrl}/management/emergency-halt`, {
      project: currentProject,
    }).then((response) => {
      dispatch({
        type: FETCH_EMERGENCYHALT_SUCCESS,
        payload: response.data.result,
      });
    }).catch((error) => {
      notistackErrorAdd(
        dispatch,
        error,
      );
      dispatch({
        type: FETCH_EMERGENCYHALT_FAIL,
        payload: error,
      });
    });
  };
}

export function updateEmergencyHalt(halted) {
  return function (dispatch, getState) {
    const { currentProject } = getState().selectedProject;
    axios.post(`${window.myConfig.apiUrl}/management/emergency-halt/update`, {
      halted,
      project: currentProject,
    }).then((response) => {
      dispatch({
        type: FETCH_EMERGENCYHALT_SUCCESS,
        payload: response.data.result,
      });
    }).catch((error) => {
      notistackErrorAdd(
        dispatch,
        error,
      );
    });
  };
}
