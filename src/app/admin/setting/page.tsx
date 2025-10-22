// 'use client';

// import React, { useEffect, useState } from 'react';
// import { getAdminCategoryList, addCategory, updateCategory, deleteCategory } from '@/app/_api/adminApi';
// import { AddCategoryReq, CategoryDto, UpdateCategoryReq } from '@/app/_api/dto/admin';
// import { useMutation, useQueryClient } from '@tanstack/react-query';
// import { AxiosError } from 'axios';
// import {
//   Box,
//   List,
//   ListItem,
//   ListItemAvatar,
//   ListItemText,
//   Avatar,
//   IconButton,
//   TextField,
//   Button,
//   Collapse,
//   Typography,
//   Dialog,
//   DialogActions,
//   DialogContent,
//   DialogContentText,
//   DialogTitle,
// } from '@mui/material';
// import {
//   Folder as FolderIcon,
//   Delete as DeleteIcon,
//   Edit as EditIcon,
//   ExpandLess,
//   ExpandMore,
//   Add as AddIcon,
// } from '@mui/icons-material';
// import { IsErrorResponse } from '@/app/_api/dto/responseDto';

// const CategorySetting: React.FC = () => {
//   const [categories, setCategories] = useState<CategoryDto[]>([]);
//   const [newCategoryName, setNewCategoryName] = useState('');
//   const [editCategoryName, setEditCategoryName] = useState('');
//   const [openEditDialog, setOpenEditDialog] = useState(false);
//   const [openAddDialog, setOpenAddDialog] = useState(false);
//   const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null);
//   const [openCategory, setOpenCategory] = useState<Record<number, boolean>>({});

//   const queryClient = useQueryClient();

//   const getAdminCategoryListApi = async () => {
//     const res = await getAdminCategoryList();
//     return res;
//   };

//   const { mutate: getAdminCategoryListMutate } = useMutation({
//     mutationFn: getAdminCategoryListApi,
//     onSuccess: (mutateData) => {
//       if (mutateData.header.resultCode === 0) {
//         const data = mutateData.data;
//         setCategories(data.categoryList);
//       } else {
//         alert(mutateData.header.resultMessage);
//       }
//     },
//     onError: (error: AxiosError) => {
//       if (error.response?.status === 400) {
//         alert('카테고리 조회 실패');
//       } else if (IsErrorResponse(error.response?.data)) {
//         alert(error.response!.data.errorData);
//       } else {
//         alert('서버 오류 발생');
//       }
//     },
//   });

//   const addCategoryApi = async (addCategoryReq: AddCategoryReq) => {
//     const res = await addCategory(addCategoryReq);
//     return res;
//   };

//   const { mutate: addCategoryMutate } = useMutation({
//     mutationFn: addCategoryApi,
//     onSuccess: (mutateData) => {
//       if (mutateData.header.resultCode === 0) {
//         getAdminCategoryListMutate();
//       } else {
//         alert(mutateData.header.resultMessage);
//       }
//     },
//     onError: (error: AxiosError) => {
//       if (error.response?.status === 400) {
//         alert('카테고리 등록 실패');
//       } else if (IsErrorResponse(error.response?.data)) {
//         alert(error.response!.data.errorData);
//       } else {
//         alert('서버 오류 발생');
//       }
//     },
//   });

//   const updateCategoryApi = async (updateCategoryReq: UpdateCategoryReq) => {
//     const res = await updateCategory(updateCategoryReq);
//     return res;
//   };

//   const { mutate: updateCategoryMutate } = useMutation({
//     mutationFn: updateCategoryApi,
//     onSuccess: (mutateData) => {
//       if (mutateData.header.resultCode === 0) {
//         getAdminCategoryListMutate();
//       } else {
//         alert(mutateData.header.resultMessage);
//       }
//     },
//     onError: (error: AxiosError) => {
//       if (error.response?.status === 400) {
//         alert('카테고리 수정 실패');
//       } else if (IsErrorResponse(error.response?.data)) {
//         alert(error.response!.data.errorData);
//       } else {
//         alert('서버 오류 발생');
//       }
//     },
//   });

//   const deleteCategoryApi = async (id: number) => {
//     const res = await deleteCategory(id);
//     return res;
//   };

//   const { mutate: deleteCategoryMutate } = useMutation({
//     mutationFn: deleteCategoryApi,
//     onSuccess: (mutateData) => {
//       if (mutateData.header.resultCode === 0) {
//         getAdminCategoryListMutate();
//       } else {
//         alert(mutateData.header.resultMessage);
//       }
//     },
//     onError: (error: AxiosError) => {
//       if (error.response?.status === 400) {
//         alert('카테고리 삭제 실패');
//       } else if (IsErrorResponse(error.response?.data)) {
//         alert(error.response!.data.errorData);
//       } else {
//         alert('서버 오류 발생');
//       }
//     },
//   });

//   const handleOpenEditDialog = (category: CategoryDto) => {
//     setEditCategoryName(category.categoryName);
//     setSelectedCategoryId(category.id);
//     setOpenEditDialog(true);
//   };

//   const handleCloseEditDialog = () => {
//     setOpenEditDialog(false);
//     setSelectedCategoryId(null);
//   };

//   const handleOpenAddDialog = (categoryId: number) => {
//     setSelectedCategoryId(categoryId);
//     setNewCategoryName('');
//     setOpenAddDialog(true);
//   };

//   const handleCloseAddDialog = () => {
//     setOpenAddDialog(false);
//     setSelectedCategoryId(null);
//   };

//   const handleDeleteCategory = (categoryId: number) => {
//     if (window.confirm('해당 카테고리를 삭제하시겠습니까?')) {
//       deleteCategoryMutate(categoryId);
//     }
//   };

//   const handleAddCategory = () => {
//     if (newCategoryName.trim()) {
//       if (selectedCategoryId != null) {
//         const addCategoryReq: AddCategoryReq = {
//           parentsId: selectedCategoryId,
//           categoryName: newCategoryName,
//         };
//         addCategoryMutate(addCategoryReq);
//       }
//       handleCloseAddDialog();
//     }
//   };

//   const handleUpdateCategory = () => {
//     if (selectedCategoryId != null) {
//       const updateCategoryReq: UpdateCategoryReq = {
//         id: selectedCategoryId,
//         name: editCategoryName,
//       };

//       updateCategoryMutate(updateCategoryReq);
//     }
//     handleCloseEditDialog();
//   };

//   const handleToggleCategory = (categoryId: number) => {
//     setOpenCategory((prevState) => ({
//       ...prevState,
//       [categoryId]: !prevState[categoryId],
//     }));
//   };

//   useEffect(() => {
//     getAdminCategoryListMutate();
//   }, []);

//   const renderSubCategories = (subCategories: CategoryDto[], depth: number = 1) => {
//     return subCategories.map((subCategory) => (
//       <React.Fragment key={subCategory.id}>
//         <ListItem
//           onClick={() => handleToggleCategory(subCategory.id)}
//           className={`flex items-center border-b border-gray-300 hover:bg-gray-100 pl-${depth * 4}`}
//         >
//           {/* 아이콘 버튼: 추가 */}
//           <ListItemAvatar>
//             <IconButton
//               edge="end"
//               aria-label="add"
//               className="mr-2 text-blue-600 hover:text-blue-700"
//               onClick={(e) => {
//                 e.stopPropagation(); // ListItem 클릭 이벤트 막기
//                 handleOpenAddDialog(subCategory.id);
//               }}
//             >
//               <AddIcon />
//             </IconButton>
//           </ListItemAvatar>

//           {/* 카테고리 이름 */}
//           <ListItemText primary={subCategory.categoryName} className="font-bold" />

//           {/* 수정 버튼 */}
//           <IconButton
//             edge="end"
//             aria-label="edit"
//             className="mr-2 text-blue-600 hover:text-blue-700"
//             onClick={(e) => {
//               e.stopPropagation();
//               handleOpenEditDialog(subCategory);
//             }}
//           >
//             <EditIcon />
//           </IconButton>

//           {/* 삭제 버튼 */}
//           {!(subCategory.subCategories && subCategory.subCategories.length > 0) && (
//             <IconButton
//               edge="end"
//               aria-label="delete"
//               className="mr-2 text-blue-600 hover:text-blue-700"
//               onClick={(e) => {
//                 e.stopPropagation();
//                 handleDeleteCategory(subCategory.id);
//               }}
//             >
//               <DeleteIcon />
//             </IconButton>
//           )}

//           {/* Expand / Collapse 아이콘 */}
//           {subCategory.subCategories &&
//             subCategory.subCategories.length > 0 &&
//             (openCategory[subCategory.id] ? <ExpandLess /> : <ExpandMore />)}
//         </ListItem>

//         {/* 하위 카테고리 */}
//         {subCategory.subCategories && subCategory.subCategories.length > 0 && (
//           <Collapse in={openCategory[subCategory.id]} timeout="auto" unmountOnExit>
//             <List component="div" disablePadding>
//               {renderSubCategories(subCategory.subCategories, depth + 1)}
//             </List>
//           </Collapse>
//         )}
//       </React.Fragment>
//     ));
//   };

//   return (
//     <div className="p-4">
//       <h2 className="text-xl font-semibold mb-4">Category Settings</h2>

//       {/* Category List */}
//       <ul className="border border-gray-200 rounded-md overflow-hidden mb-4">
//         <li className="px-4 py-2 text-sm text-red-500">* 카테고리 변경 후 서버 재시작 필수</li>

//         <li className="flex items-center px-4 py-2 border-t border-gray-200">
//           <button className="text-blue-600 hover:text-blue-700 mr-2" onClick={() => handleOpenAddDialog(0)}>
//             <AddIcon />
//           </button>
//         </li>

//         {categories.map((category) => (
//           <React.Fragment key={category.id}>
//             <li
//               className="flex items-center justify-between px-4 py-2 border-t border-gray-200 hover:bg-gray-100 cursor-pointer"
//               onClick={() => handleToggleCategory(category.id)}
//             >
//               <div className="flex items-center">
//                 <button
//                   className="text-blue-600 hover:text-blue-700 mr-2"
//                   onClick={(e) => {
//                     e.stopPropagation();
//                     handleOpenAddDialog(category.id);
//                   }}
//                 >
//                   <AddIcon />
//                 </button>
//                 <span className="font-bold">{category.categoryName}</span>
//               </div>

//               <div className="flex items-center">
//                 <button
//                   className="text-blue-600 hover:text-blue-700 mr-2"
//                   onClick={(e) => {
//                     e.stopPropagation();
//                     handleOpenEditDialog(category);
//                   }}
//                 >
//                   <EditIcon />
//                 </button>

//                 {!(category.subCategories && category.subCategories.length > 0) && (
//                   <button
//                     className="text-blue-600 hover:text-blue-700 mr-2"
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       handleDeleteCategory(category.id);
//                     }}
//                   >
//                     <DeleteIcon />
//                   </button>
//                 )}

//                 {category.subCategories &&
//                   category.subCategories.length > 0 &&
//                   (openCategory[category.id] ? <ExpandLess /> : <ExpandMore />)}
//               </div>
//             </li>

//             {/* 하위 카테고리 */}
//             {category.subCategories && category.subCategories.length > 0 && (
//               <Collapse in={openCategory[category.id]} timeout="auto" unmountOnExit>
//                 <ul className="pl-4">{renderSubCategories(category.subCategories)}</ul>
//               </Collapse>
//             )}
//           </React.Fragment>
//         ))}
//       </ul>

//       {/* Add Category Dialog */}
//       <Dialog open={openAddDialog} onClose={handleCloseAddDialog}>
//         <DialogTitle>Add Subcategory</DialogTitle>
//         <DialogContent>
//           <DialogContentText>Enter a name for the new subcategory:</DialogContentText>
//           <TextField
//             autoFocus
//             margin="dense"
//             label="Subcategory Name"
//             fullWidth
//             value={newCategoryName}
//             onChange={(e) => setNewCategoryName(e.target.value)}
//           />
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={handleCloseAddDialog} color="primary">
//             Cancel
//           </Button>
//           <Button onClick={handleAddCategory} color="primary">
//             Add
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* Edit Category Dialog */}
//       <Dialog open={openEditDialog} onClose={handleCloseEditDialog}>
//         <DialogTitle>Edit Category</DialogTitle>
//         <DialogContent>
//           <DialogContentText>Enter a new name for the category:</DialogContentText>
//           <TextField
//             autoFocus
//             margin="dense"
//             label="Category Name"
//             fullWidth
//             value={editCategoryName}
//             onChange={(e) => setEditCategoryName(e.target.value)}
//           />
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={handleCloseEditDialog} color="primary">
//             Cancel
//           </Button>
//           <Button onClick={handleUpdateCategory} color="primary">
//             Save
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </div>
//   );
// };

// export default CategorySetting;

'use client';

function Page() {
  return <div>페이지</div>;
}

export default Page;
