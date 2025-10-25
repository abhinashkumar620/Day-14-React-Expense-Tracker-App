import { Button, DatePicker, Form, Input, InputNumber, Modal, Select, } from "antd";
import moment from "moment";
import React, { useState } from "react";
import { BiEdit } from "react-icons/bi";
import { MdOutlineAdd } from "react-icons/md";
import { TbTrash } from "react-icons/tb";
import { useExpense } from "./zustand/useExpense";
import { nanoid } from "nanoid";
import { ToastContainer, toast } from "react-toastify";
const { Option, OptGroup } = Select;

const App = () => {
  const [form] = Form.useForm()
  const [open, setOpen] = useState(false)
  const { expenses, setExpense, deleteExpense, updateExpense } = useExpense()
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState('');

  const creatda = (values) => {
    values.date = moment(values.date).toDate();

    if (editId) {
      updateExpense(editId, values);
      toast.success('Update is success')

    } else {
    
      values.id = nanoid();
      setExpense(values);
    }

    handalClogr();
  };


  const handalClogr = () => {
    setOpen(false);
    form.resetFields();
    setEditId(null); 
  };


  const edit = (item) => {
    setOpen(true);
    form.setFieldsValue({
      ...item,
      date: moment(item.date), 
    });
    setEditId(item.id); 
  };
  const filteredExpenses = expenses.filter((item) => {
    const searchText = search.toLowerCase();
    return (
      item.title.toLowerCase().includes(searchText) ||
      item.description.toLowerCase().includes(searchText) ||
      item.amount.toString().includes(searchText) ||
      moment(item.date).format("MMM D, YYYY").toLowerCase().includes(searchText) ||
      (item.actions && item.actions.toLowerCase().includes(searchText))
    );
  });


  return (
    <>
      <div className="min-h-screen bg-gray-900 text-white py-3  ">
        <div className="w-11/12 md:w-10/12 border-2 border-pink-500 mx-auto rounded-md p-5">
          <div className="p-5 flex flex-col gap-6">
            {/* Header section */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <h1 className="text-2xl font-bold text-center md:text-left">
                Expense Tracker App
              </h1>
              <button onClick={() => setOpen(true)} className="flex justify-center items-center gap-1 border bg-green-500 hover:scale-105 transition-transform duration-75 rounded-lg p-2 font-bold text-gray-100">
                <MdOutlineAdd className="font-bold text-xl" />
                Add new
              </button>
            </div>

            {/* Search input */}
            <div className="w-full md:w-10/12 mx-auto px-3 md:px-0">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by title..."
                className="w-full p-3 rounded-md bg-gray-900 shadow-xl text-white border border-gray-100"
              />

            </div>
          </div>

          <div className="w-full  overflow-y-auto max-h-[500px] md:overflow-visible">
            {/* Desktop Table */}
            <table className="w-full bg-slate-800 text-white border-collapse hidden md:table">
              <thead className="bg-slate-700">
                <tr >
                  <th className="p-6 text-left">Title</th>
                  <th className="p-6 text-left">Description</th>
                  <th className="p-6 text-left">Amount</th>
                  <th className="p-6 text-left">Date</th>
                  <th className="p-6 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredExpenses.map((item, index) => (
                  <tr key={index} className="border-b border-blue-400 hover:bg-slate-600 transition">
                    <td className="p-5">{item.title}</td>
                    <td className="p-5">{item.description}</td>
                    <td className="p-3">₹{item.amount}</td>
                    <td className="p-3">{moment(item.date).format("MMM D, YYYY")}</td>
                    <td className="p-5">
                      <div className="flex gap-2">
                        <button onClick={() => edit(item)} className="w-8 h-8 bg-green-500 text-white flex items-center justify-center rounded hover:bg-green-600">
                          <BiEdit />
                        </button>
                        <button onClick={() => deleteExpense(item.id)} className="w-8 h-8 bg-red-500 text-white flex items-center justify-center rounded hover:bg-red-600">
                          <TbTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>

            {/* Mobile Card Layout */}
            <div className="md:hidden flex flex-col gap-4 p-2">
              {filteredExpenses.map((item, index) => (
                <div key={index} className="bg-slate-800 p-4 rounded-md shadow text-sm border border-slate-600">
                  <div className="mb-2">
                    <span className="font-semibold text-gray-300">Title: </span>{item.title}
                  </div>
                  <div className="mb-2">
                    <span className="font-semibold text-gray-300">Description: </span>{item.description}
                  </div>
                  <div className="mb-2">
                    <span className="font-semibold text-gray-300">Amount: </span>₹{item.amount}
                  </div>
                  <div className="mb-2">
                    <span className="font-semibold text-gray-300">Date: </span>{moment(item.date).format("MMM D, YYYY")}
                  </div>
                  <div className="mb-2">
                    <span className="font-semibold text-gray-300">Action: </span>{item.actions}
                  </div>
                  <div className="flex gap-2 mt-3">
                    <button
                      onClick={() => edit(item)}
                      className="w-8 h-8 bg-green-500 text-white flex items-center justify-center rounded hover:bg-green-600"
                    >
                      <BiEdit />
                    </button>
                    <button
                      onClick={() => deleteExpense(item.id)}
                      className="w-8 h-8 bg-red-500 text-white flex items-center justify-center rounded hover:bg-red-600"
                    >
                      <TbTrash />
                    </button>
                  </div>
                </div>
              ))}
            </div>

          </div>
          <div className="flex fixed  bg-slate-900 w-full bottom-0 left-0 items-center justify-center md:justify-end mt-3 px-4">
            <h1 className="text-lg md:text-2xl font-bold p-2 text-center md:text-right">
              Total Expenses: ₹{expenses.reduce((sum, item) => sum + item.amount, 0)}
            </h1>
          </div>

        </div>
        <Modal
          open={open}
          footer={null}
          onCancel={handalClogr}
          bodyStyle={{ padding: 16 }}
        
        >
          <Form
            layout="vertical"
            onFinish={creatda}
            form={form}
            className="text-white"
          >
            <Form.Item
              label="Expense Title"
              name="title"
              rules={[{ required: true, message: "Please enter a title" }]}
            >
              <Input placeholder="Enter an expense here" size="large" />
            </Form.Item>

            <Form.Item
              name="description"
              label="Description"
              rules={[{ required: true, message: "Please enter a description" }]}
            >
              <Input.TextArea
                size="large"
                placeholder="Enter a description here"
                rows={3}
              />
            </Form.Item>

            <Form.Item
              label="Amount"
              name="amount"
              rules={[{ required: true, message: "Please enter an amount" }]}
            >
              <InputNumber
                placeholder="Enter amount here"
                size="large"
                className="w-full"
              />
            </Form.Item>

            <Form.Item
              label="Date"
              name="date"
              rules={[{ required: true, message: "Please enter a date" }]}
            >
              <DatePicker
                placeholder="Enter date here"
                size="large"
                className="w-full"
              />
            </Form.Item>

            <Form.Item
              label="Actions"
              name="actions"
              rules={[{ required: true, message: "Please select an action" }]}
            >
              <Select size="large" placeholder="Select an action">
                <OptGroup label="Approval">
                  <Option value="Yes">Yes</Option>
                  <Option value="No">No</Option>
                </OptGroup>
              </Select>
            </Form.Item>

            <Form.Item>
              <Button
                size="large"
                type="primary"
                className="!bg-green-500 hover:!bg-green-600 hover:scale-105 transition-transform w-full"
                htmlType="submit"
              >
                Submit
              </Button>
            </Form.Item>
          </Form>
        </Modal>

        <ToastContainer />
      </div>
    </>
  );
};

export default App;
