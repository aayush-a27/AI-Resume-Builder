import { body, param, query } from 'express-validator';
export const idValidation=[param('id').isMongoId().withMessage('Invalid resume id')];
export const listValidation=[query('page').optional().isInt({min:1}),query('limit').optional().isInt({min:1,max:50})];
export const resumeValidation=[
  body('title').optional().trim().isLength({max:120}),
  body('personal.email').optional({checkFalsy:true}).isEmail(),
  body('summary').optional().isLength({max:2000}),
  body('skills').optional().isArray({max:50}),
  body('template').optional().isIn(['modern','classic','minimal']),
  body('accent').optional().matches(/^#[0-9a-f]{6}$/i),
];
