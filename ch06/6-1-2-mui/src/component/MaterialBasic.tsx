import { Button, css } from "@mui/material";

export default function MaterialBasic() {
  const font = css({ textTransform: "none" });

  return (
    <>
      {/**
       * css는 오류가 발생해서 문서를 찾아보니 sx를 사용할 수 있는 듯 하다.
       * https://mui.com/material-ui/api/button/
       */}
      <Button variant="text" color="secondary" sx={font}>
        Text
      </Button>
      <Button variant="contained" color="secondary" sx={font}>
        Contained
      </Button>
      <Button variant="outlined" color="secondary" sx={font}>
        Outlined
      </Button>
    </>
  );
}
