import styled from "styled-components";

export const Content = styled.section`
   min-height: calc(100vh - 141px);
   background: #f4f4f4;
`;

export const AboutBlock = styled.div`
   background: #fff;
   position: relative;
   padding: 20px;
   margin-bottom: 30px;
   border-radius: 10px;
   box-shadow: 3px 3px 6px #bebebe, -1px -1px 6px #ffffff;
   // height: calc(100% - 30px);

   h4 {
      font-size: 24px;
      font-weight: 600;
      margin-bottom: 22px;
      text-transform: capitalize;
   }

   p{
      line-height: 1.84;
   }

   .single-info {
      display: flex;
      margin-bottom: 10px;

      &:last-child{
         margin-bottom: 0;
      }
   }

   .info-title {
      font-weight: 500;
      font-size: 16px;
      width: 30%;
   }

   .info-detail {
      font-size: 16px;
      flex: 1;
  }
`;

export const TreeBlock = styled.div`
  position: relative;
  padding-left: 20px;

  &:before{
     content: '';
     position: absolute;
     left: 0;
     top: 0;
     width: 2px;
     height: 100%;
     background: #dc3545;
  }
`;

export const TreeCard = styled.div`
  padding: 0 15px;
//   box-shadow: 0 .5rem 1rem rgba(0,0,0,.15);
  position: relative;
//   background: #f8f8f8;
  margin-bottom: 20px;
  border-radius: 5px;

  &:last-child{
     margin-bottom: 0;
  }

  &:before{
   content: '';
   position: absolute;
   left: -26px;
   top: 0px;
   width: 15px;
   height: 15px;
   border-radius: 50%;
   border: 2px solid #dc3545;
   background: #fff;
  }

  &:hover:before{
   background: #dc3545;
  }

  span{
     font-size: 14px;
     color: #6c757d;
  }

  a{
     color: #dc3545;
     font-size: 15px;
  }

  ul{
     padding-left: 15px;
     margin-left: 15px;
     margin-bottom: 0;
     list-style: disc;

     li{
        font-size: 13px;
        color:  #6c757d;
     }
  }
`;