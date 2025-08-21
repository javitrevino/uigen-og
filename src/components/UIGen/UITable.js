import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Checkbox
} from '@mui/material';

const UITable = ({
  data = [],
  columns = [],
  showCheckbox = true,
  size = 'small',
  headerCellStyle = {
    fontWeight: 'bold'
  },
  checkboxColor = 'success',
  ...props
}) => {
  return (
    <TableContainer component={Paper} {...props}>
      <Table size={size}>
        <TableHead>
          <TableRow>
            {showCheckbox && (
              <TableCell padding="checkbox">
                <Checkbox color={checkboxColor} />
              </TableCell>
            )}
            {columns.map((column) => (
              <TableCell
                key={column.field}
                sx={{ ...headerCellStyle, ...column.headerStyle }}
              >
                {column.header}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((row, index) => (
            <TableRow key={index}>
              {showCheckbox && (
                <TableCell padding="checkbox">
                  <Checkbox color={checkboxColor} />
                </TableCell>
              )}
              {columns.map((column) => (
                <TableCell key={column.field}>
                  {row[column.field]}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default UITable;
