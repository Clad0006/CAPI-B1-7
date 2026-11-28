import {vi,expect,test} from "vitest";
import React from "react";
import userEvent from '@testing-library/user-event'
import {render,screen,within } from "@testing-library/react";
import { Router, Route, Switch } from 'wouter';
import { memoryLocation } from 'wouter/memory-location';
import Game from "../../src/components/Game/game.jsx";
import ConfigForm from "../../src/components/ConfigForm/configForm.jsx";
import { fireEvent } from "@testing-library/react";

test('state_json_loop', async() => {

    // Charger un état de jeu

    const user = userEvent.setup();
    const location = memoryLocation({
        path: '/'
    });

    const json = {
        "backlog" : {
            "projet": "Bibliothèque en ligne",
            "fonctionnalites": [
                { "id": "F1", "titre": "Rechercher un livre par titre", "estimation": 3 },
                { "id": "F2", "titre": "Emprunter un livre disponible", "estimation": -1 },
                { "id": "F3", "titre": "Recevoir un rappel avant la date de retour","estimation": -1 }
            ]
        },
        "fonctionnalite_courrante" : 2,
        "regle": "strict",
        "joueurs" : ["a", "b", "c", "d"]
    }

    const file = new File(
        [JSON.stringify(json)],
        'test.json',
        { type: 'application/json' }
    );

    render(
        <Router hook={location.hook}>
            <Switch>
                <Route path="/" component={ConfigForm} />
                <Route
                    path="/poker"
                    component={() => <>
                        {JSON.parse(
                            sessionStorage.getItem('playersData') || '{}'
                        ).map ((item, index) => (
                                <div key={index}>
                                    <p>Joueur {index +1} : {item}</p>
                                </div>
                            )
                        )}
                        <Game backlog={json.backlog}/>
                    </>}
                />
            </Switch>
        </Router>
    );

    const input = screen.getByLabelText(/sauvegarde/i);
    await user.upload(input, file);

    const form = input.closest("form");
    fireEvent.submit(form);

    // Verifier que le'état chargé correspond au json donné

    expect(await screen.findByRole("heading", { name: "F2. Emprunter un livre disponible" })).toBeInTheDocument();
    expect(await screen.findByText(/Joueur 1 : a/i)).toBeInTheDocument();

    // Recupérer l'état en votant café pour chaque joueur

    const createObjectURL = vi.spyOn(URL, 'createObjectURL')
        .mockReturnValue('blob:test');

    await user.click(screen.getByRole("button",{name: "Café"}));
    expect(await screen.findByText(/Au tour de "b" de voter/i)).toBeInTheDocument();

    await user.click(screen.getByRole("button",{name: "Café"}));
    expect(await screen.findByText(/Au tour de "c" de voter/i)).toBeInTheDocument();

    await user.click(screen.getByRole("button",{name: "Café"}));
    expect(await screen.findByText(/Au tour de "d" de voter/i)).toBeInTheDocument();

    await user.click(screen.getByRole("button",{name: "Café"}));

    // Intercepter le fichier généré et vérifier son contenu (Il doit être exactement le même que celui utilisé pour arriver a cet état au début du test)

    const blob = createObjectURL.mock.calls[0][0];

    const text = await blob.text();
    const test_json = JSON.parse(text);

    expect(test_json).toEqual(json)
})
