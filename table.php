<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>List-Employee</title>
    <link rel="stylesheet" href="CSS FOLDER/table.css">
    <link rel="stylesheet" href="CSS FOLDER/form.css">
</head>
<body>
    
    <div>
        <button id="register-button" onclick="RegisterForm()">REGISTER</button>
    </div>

     <div class="Main-Division-Table" id="Table">
    <table>
        <thead>
            <tr>
                <th>First Name</th>
                <th>Last Name</th>
                <th>Email</th>
                <th>Address</th>
                <th>Status</th>
            </tr>
        </thead>
        <tbody>
            <?php
                 include("connect.php"); 

                    $sql = "SELECT * FROM userregister";
                    $result = $conn->query($sql);

                    if ($result->num_rows > 0) {
                        while ($row = $result->fetch_assoc()) {
                            ?>
                            <tr>
                                <td><?= htmlspecialchars($row['fname']); ?></td>
                                <td><?= htmlspecialchars($row['lname']); ?></td>
                                <td><?= htmlspecialchars($row['email']); ?></td>
                                <td><?= htmlspecialchars($row['address']); ?></td>
                                <td class="status">
                                    <button class="update" data-id="<?= $row['id']; ?>">UPDATE</button>
                                    <button class="delete" data-id="<?= $row['id']; ?>">DELETE</button>
                                </td>
                            </tr>
                            <?php
                        }
                    } else {
                        ?>
                        <tr>
                            <td colspan="5">No data found</td>
                        </tr>
                        <?php
                    }

                    $conn->close();
                    ?>
                </tbody>
            </table>
        </div>


        <div class="Information-Form" style="display: none;" id="Information-Form">
            <h1 class="title">Regisrtration Form</h1>
            <form method="POST" action="registerForm.php">
                <div class="input-fields">
                      <input type="text" placeholder="First Name" class="FirstName" name="FirstName">
                      <input type="text" placeholder="Last Name" name="LastName">
                </div>

               <div class="input-fields">
                      <input type="text" placeholder="Email" class="FirstName" name="Email">
                      <input type="text" placeholder="Address" name="Address">
                </div>

                <div class="button">
                    <button name="register">SUBMIT</button>
                </div>
                
                <div class="input-fields"> 
                        <label for="">ACTIVE</label>
                </div>

            </form>
        </div>

        <script src="javascript/user_information.js"></script>
</body>
</html>