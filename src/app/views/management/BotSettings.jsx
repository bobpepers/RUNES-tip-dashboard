import React, {
  useEffect,
  useState,
} from 'react';
import {
  connect,
  useDispatch,
} from 'react-redux';
import {
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Select,
  MenuItem,
  Paper,
  Typography,
} from '@mui/material';

import {
  fetchBotSettings,
  updateBotSettings,
} from '../../actions/botSettings';
import {
  fetchEmergencyHalt,
  updateEmergencyHalt,
} from '../../actions/emergencyHalt';

const BotSettingsView = function (props) {
  const {
    auth,
    botSettings,
    emergencyHalt,
    selectedProject,
  } = props;
  const dispatch = useDispatch();
  const [inEditMode, setInEditMode] = useState({
    status: false,
    rowKey: null,
  });
  const [unitMaintenance, setUnitMaintenance] = useState(null);
  const [unitEnabled, setUnitEnabled] = useState(null);

  const onEdit = ({
    id,
    currentUnitMaintenance,
    currentUnitEnabled,
  }) => {
    setInEditMode({
      status: true,
      rowKey: id,
    })
    setUnitMaintenance(currentUnitMaintenance);
    setUnitEnabled(currentUnitEnabled);
  }

  const onSave = async ({ id }) => {
    await dispatch(updateBotSettings(id, unitMaintenance, unitEnabled));
    setInEditMode({
      status: false,
      rowKey: null,
    });
    setUnitMaintenance(null);
    setUnitEnabled(null);
  }

  const onCancel = () => {
    setInEditMode({
      status: false,
      rowKey: null,
    });
    setUnitMaintenance(null);
    setUnitEnabled(null);
  }

  useEffect(() => {
    if (auth.authenticated) {
      dispatch(fetchBotSettings());
      dispatch(fetchEmergencyHalt());
    }
  }, [
    auth,
  ]);

  const halt = emergencyHalt && emergencyHalt.data;
  const project = selectedProject && selectedProject.currentProject;
  let haltLabel = '...';
  if (halt) haltLabel = halt.halted ? 'ON' : 'OFF';
  const onToggleHalt = () => {
    if (!halt) return;
    const next = !halt.halted;
    const question = next
      ? `HALT ${project}? This freezes all ${halt.ticker} deposit crediting, withdrawals and transfers in the bot right away.`
      : `RESUME ${project}? Deposits will be credited and queued withdrawals sent again. Only resume once the chain and the node are verified. Restart the bot afterwards so reactdrops and trivia that ended during the halt pay out.`;
    // eslint-disable-next-line no-alert
    if (window.confirm(question)) {
      dispatch(updateEmergencyHalt(next));
    }
  };

  useEffect(() => { }, [
    botSettings,
  ]);

  return (
    <div className="height100 content">
      <Paper
        style={{
          padding: 16,
          marginBottom: 16,
          border: `2px solid ${halt && halt.halted ? '#d32f2f' : '#2e7d32'}`,
        }}
      >
        <Typography variant="h6">
          Emergency halt
          {project ? ` (${project})` : ''}
          {': '}
          {haltLabel}
        </Typography>
        <Typography variant="body2" style={{ margin: '8px 0' }}>
          {halt && halt.halted
            ? `All ${halt.ticker} deposit crediting, withdrawals and transfers are frozen. Deposits are still recorded.`
            : 'Freezes all deposit crediting, withdrawals (requests and sending) and in-bot transfers at once.'}
          {halt && halt.changedAt ? ` Last changed ${new Date(halt.changedAt).toLocaleString()}.` : ''}
        </Typography>
        <Button
          variant="contained"
          color={halt && halt.halted ? 'success' : 'error'}
          size="large"
          disabled={!halt}
          onClick={onToggleHalt}
        >
          {halt && halt.halted ? 'Resume' : 'Halt deposits, withdrawals & transfers'}
        </Button>
      </Paper>
      <TableContainer>
        <Table
          size="small"
          aria-label="simple table"
        >
          <TableHead>
            <TableRow>
              <TableCell>id</TableCell>
              <TableCell align="right">name</TableCell>
              <TableCell align="right">maintenance</TableCell>
              <TableCell align="right">enabed</TableCell>
              <TableCell align="right">modify</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {botSettings
              && botSettings.data
              && botSettings.data.map((setting, i) => (
                <TableRow key={i}>
                  <TableCell component="th" scope="row">
                    {setting.id}
                  </TableCell>
                  <TableCell component="th" scope="row" align="right">
                    {setting.name}
                  </TableCell>

                  <TableCell align="right">
                    {
                      inEditMode.status && inEditMode.rowKey === setting.id ? (
                        <Select
                          label="Enabled"
                          // defaultValue={unitEnabled ? 'true' : 'false'}
                          value={unitMaintenance}
                          onChange={(event) => setUnitMaintenance(event.target.value)}
                        >
                          <MenuItem key="enableTrue" value="true">
                            True
                          </MenuItem>
                          <MenuItem key="enableFalse" value="false">
                            False
                          </MenuItem>
                        </Select>
                      ) : (
                        <span>{setting.maintenance ? 'true' : 'false'}</span>
                      )
                    }
                  </TableCell>

                  <TableCell align="right">
                    {
                      inEditMode.status && inEditMode.rowKey === setting.id ? (
                        <Select
                          label="Enabled"
                          // defaultValue={unitEnabled ? 'true' : 'false'}
                          value={unitEnabled}
                          onChange={(event) => setUnitEnabled(event.target.value)}
                        >
                          <MenuItem key="enableTrue" value="true">
                            True
                          </MenuItem>
                          <MenuItem key="enableFalse" value="false">
                            False
                          </MenuItem>
                        </Select>
                      ) : (
                        <span>{setting.enabled ? 'true' : 'false'}</span>
                      )
                    }
                  </TableCell>

                  <TableCell align="right">
                    {
                      inEditMode.status && inEditMode.rowKey === setting.id ? (
                        <>
                          <Button
                            variant="contained"
                            color="primary"
                            size="large"
                            onClick={() => onSave({
                              id: setting.id,
                              maintenance: unitMaintenance,
                              enabled: unitEnabled,
                            })}
                          >
                            Save
                          </Button>

                          <Button
                            variant="contained"
                            color="primary"
                            size="large"
                            style={{ marginLeft: 8 }}
                            onClick={() => onCancel()}
                          >
                            Cancel
                          </Button>
                        </>
                      ) : (
                        <Button
                          variant="contained"
                          color="primary"
                          size="large"
                          onClick={() => onEdit({
                            id: setting.id,
                            currentUnitMaintenance: setting.maintenance,
                            currentUnitEnabled: setting.enabled,
                          })}
                        >
                          Edit
                        </Button>
                      )
                    }
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  )
}

function mapStateToProps(state) {
  return {
    auth: state.auth,
    botSettings: state.botSettings,
    emergencyHalt: state.emergencyHalt,
    selectedProject: state.selectedProject,
  };
}

export default connect(mapStateToProps, null)(BotSettingsView);
