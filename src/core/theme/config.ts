export const colors = {
  primary: {
    main: '#272D7F',
    light: '#fafbfc',
    success: '#d4edda',
    error: '#f7d7da',
    black: '#000000',
  },
  text: {
    main: '#2F2F2F',
    lightGrey: '#828282',
    darkGreen: '#000c',
    error: '#79494d',
  },
};

export const defaultTheme = {
  token: {
    colorText: colors.text.main,
    colorPrimary: colors.primary.main,
    colorPrimaryBorder: colors.primary.main,
    fontFamily:
      "Roboto, 'Helvetica Neue', Arial, sans-serif,'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol'",
  },

  components: {
    Layout: {
      siderBg: colors.primary.light,
      headerBg: 'white',
      headerPadding: '0 20px',
    },
    Menu: {
      itemColor: colors.text.main,
      itemHoverBg: 'transparent',
      itemHoverColor: colors.primary.main,
      itemSelectedBg: '#e1e8f0',
      itemBorderRadius: 0,
      itemSelectedColor: colors.primary.main,
      subMenuItemBg: colors.primary.light,
      itemMarginInline: 0,
      activeBarBorderWidth: 0,
    },
    Table: {
      headerColor: colors.text.lightGrey,
      fontWeightStrong: 400,
      colorLink: colors.primary.light,
      colorLinkHover: colors.primary.light,
    },

    Button: {
      primaryShadow: 'none',
      backgroundColorPrimary: colors.primary.black,
      paddingContentHorizontal: 20,
      controlHeight: 36,
      colorLink: colors.primary.main,
      contentFontSizeLG: 13,
      borderRadiusLG: 5,
      paddingInlineLG: 15,
      lineWidthFocus: 0,
      colorLinkHover: colors.primary.main,
    },

    Tag: {
      colorSuccess: colors.text.darkGreen,
      colorSuccessBg: colors.primary.success,
      colorSuccessBorder: colors.primary.success,
      colorError: colors.text.error,
      colorErrorBg: colors.primary.error,
      colorErrorBorder: colors.primary.error,
      defaultBg: '#E9E9E9',
    },

    Modal: {
      paddingLG: 0,
    },

    DatePicker: {
      cellActiveWithRangeBg: '#F2F2F2',
      cellHoverBg: colors.primary.light,
      cellHoverWithRangeBg: colors.primary.light,
    },

    Select: {
      optionSelectedBg: '#c1c1c1',
      optionActiveBg: colors.primary.light,
    },

    Tabs: {
      itemHoverColor: colors.primary.main,
    },

    Dropdown: {
      controlItemBgHover: colors.primary.light,
    },
    Pagination: {
      colorPrimary: colors.primary.main,
    },
    Breadcrumb: {
      lastItemColor: colors.text.lightGrey,
      itemColor: colors.text.lightGrey,
    },
    Alert: {
      colorText: colors.primary.main,
    },
    Progress: {
      lineBorderRadius: 6,
      defaultColor: '#4965E9',
      colorSuccess: '#4965E9',
      remainingColor: '#E8E8F1',
      colorWhite: '#252526',
      fontSize: 20,
    },
  },
};

// need thos for customization in  https://ant.design/theme-editor
