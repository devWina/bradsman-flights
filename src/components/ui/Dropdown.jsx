import { useId, useState } from 'react';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { MdArrowDropDown, MdCheck } from 'react-icons/md';

function Dropdown({ label, options, value, onChange, icon }) {
  const [anchorEl, setAnchorEl] = useState(null);
  const menuId = useId();
  const isOpen = Boolean(anchorEl);
  const selected = options.find((option) => option.value === value);

  function choose(optionValue) {
    onChange(optionValue);
    setAnchorEl(null);
  }

  return (
    <>
      <Button
        color='inherit'
        size='medium'
        startIcon={icon}
        endIcon={<MdArrowDropDown />}
        aria-label={`${label}: ${selected?.label}`}
        aria-haspopup='menu'
        aria-expanded={isOpen}
        aria-controls={isOpen ? menuId : undefined}
        onClick={(event) => setAnchorEl(event.currentTarget)}>
        {selected?.label}
      </Button>

      <Menu
        id={menuId}
        anchorEl={anchorEl}
        open={isOpen}
        onClose={() => setAnchorEl(null)}>
        {options.map((option) => (
          <MenuItem
            key={option.value}
            selected={option.value === value}
            onClick={() => choose(option.value)}
            className='gap-3 text-sm'>
            <MdCheck
              className={option.value === value ? 'visible' : 'invisible'}
            />
            {option.label}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}

export default Dropdown;
