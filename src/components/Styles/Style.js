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
   height: calc(100% - 30px);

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
