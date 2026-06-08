import {
  Button,
  Flex,
  Icon,
  Input,
  InputGroup,
  InputLeftElement,
  useDisclosure,
} from "@chakra-ui/react"
import { FaPlus, FaSearch } from "react-icons/fa"

import AddUser from "../Admin/AddUser"
import AddItem from "../Items/AddItem"

interface NavbarProps {
  type: string
  searchPlaceholder?: string
  searchValue?: string
  onSearchChange?: (value: string) => void
}

const Navbar = ({
  type,
  searchPlaceholder,
  searchValue = "",
  onSearchChange,
}: NavbarProps) => {
  const addUserModal = useDisclosure()
  const addItemModal = useDisclosure()

  return (
    <>
      <Flex py={8} gap={4} direction={{ base: "column", md: "row" }}>
        {onSearchChange && (
          <InputGroup w={{ base: "100%", md: "320px" }}>
            <InputLeftElement pointerEvents="none">
              <Icon as={FaSearch} color="ui.dim" />
            </InputLeftElement>
            <Input
              aria-label={searchPlaceholder ?? `Search ${type.toLowerCase()}s`}
              borderRadius="8px"
              fontSize={{ base: "sm", md: "inherit" }}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder={searchPlaceholder ?? "Search"}
              type="search"
              value={searchValue}
            />
          </InputGroup>
        )}
        <Button
          alignSelf={{ base: "stretch", md: "auto" }}
          variant="primary"
          gap={1}
          fontSize={{ base: "sm", md: "inherit" }}
          onClick={type === "User" ? addUserModal.onOpen : addItemModal.onOpen}
        >
          <Icon as={FaPlus} /> Add {type}
        </Button>
        <AddUser isOpen={addUserModal.isOpen} onClose={addUserModal.onClose} />
        <AddItem isOpen={addItemModal.isOpen} onClose={addItemModal.onClose} />
      </Flex>
    </>
  )
}

export default Navbar
