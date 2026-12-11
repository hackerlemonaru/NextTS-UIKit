import * as React from 'react'
import { Column, useTable } from 'react-table'
import { IUser } from '../../interfaces'

type TableProps = {
  DATA: Array<any>
  COLUMNS: Array<Column<IUser>>
}

const Table: React.FC<TableProps> = ({ COLUMNS, DATA }) => {
  const columns = React.useMemo(() => COLUMNS, [])
