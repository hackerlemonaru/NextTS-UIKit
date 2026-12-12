import { Column } from 'react-table'
import { IUser } from '../../interfaces'

export const sampleColumns: Array<Column<IUser>> = [
  {
    Header: 'Id',
    accessor: 'id'
  },
  {
    Header: 'First Name',
    accessor: 'first_name'
  },
  {
