exports.validateJob = (
  req,
  res,
  next
) => {
  const {
    title,
    company,
    location,
    jobType,
    salary,
    description
  } = req.body;

  if (
    !title ||
    !company ||
    !location ||
    !jobType ||
    !salary ||
    !description
  ) {
    return res.status(400).json({
      message:
        "All fields are required"
    });
  }

  if (isNaN(salary)) {
    return res.status(400).json({
      message:
        "Salary must be numeric"
    });
  }

  next();
};

exports.validateApplication = (
  req,
  res,
  next
) => {
  const {
    name,
    email,
    phone
  } = req.body;

  if (
    !name ||
    !email ||
    !phone
  ) {
    return res.status(400).json({
      message:
        "All fields are required"
    });
  }

  const emailRegex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (
    !emailRegex.test(email)
  ) {
    return res.status(400).json({
      message:
        "Invalid Email"
    });
  }

  next();
};