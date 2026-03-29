import { AccountTree, Home, Info, Mail } from "@mui/icons-material";
import {
  Button,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import { useCallback, useState } from "react";

const menu = [
  { title: "홈", href: "home.html", icon: Home },
  {
    title: "Contact Us",
    href: "contact.html",
    icon: Mail,
  },
  {
    title: "회사 소개",
    href: "company.html",
    icon: Info,
  },
  {
    title: "사이트맵",
    href: "sitemap.html",
    icon: AccountTree,
  },
];

export default function MaterialDrawer() {
  const [show, setShow] = useState(false);
  const handleDraw = useCallback(() => setShow((show) => !show), [setShow]);

  return (
    <>
      <Button onClick={handleDraw}>드로워</Button>
      <Drawer open={show} sx={{ height: "100vh" }} onClose={handleDraw}>
        <List>
          {menu.map((obj) => {
            const Icon = obj.icon;
            return (
              <ListItem key={obj.title}>
                <ListItemButton>
                  <Icon />
                  <ListItemText primary={obj.title} />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
      </Drawer>
    </>
  );
}
