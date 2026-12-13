module

public import EpsNetsAnalysis.BinaryGrid

@[expose] public section

namespace EpsNets3D.Transversals.Grid
noncomputable section
open scoped Classical
open Finset


open BinaryGrid
variable {d q : ℕ} {r : Label}

/-- 保留完整落入前 2q 列的标号。 -/
def fits (q : ℕ) (r : Label) := (2*r.2.1+1)*2^r.1 ≤ 2*q

def turn (S : Finset Label) (i a b z : ℕ) := if (i,a,b) ∈ S then 1-z else z

def marked (S : Finset Label) (i x y : ℕ) :=
  y%2 = turn S i (x/2) (y/2) (x%2)

def route (S : Finset Label) (u : ℕ) : ℕ → Cell
  | 0 => (2*u + turn S 0 u 0 0,0)
  | i+1 =>
    let z := route S u i
    (z.1/2,2*z.2 + turn S (i+1) (z.1/2/2) z.2 (z.1/2%2))

def cell (S : Finset Label) (d u : ℕ) : Cell :=
  ((route S u 0).1,(route S u d).2)

theorem turn_lt (S : Finset Label) (i a b z : ℕ) (t : z < 2) : turn S i a b z < 2 := by
  unfold turn;split <;> omega

theorem start (S : Finset Label) (d u : ℕ) : (cell S d u).1/2 = u := by
  simp only [cell,route]
  have := turn_lt S 0 u 0 0 (by decide)
  omega

theorem route_mark (S : Finset Label) (u i : ℕ) :
    marked S i (route S u i).1 (route S u i).2 := by
  cases i with
  | zero =>
    have e := start S 0 u
    simp only [cell,route] at e
    simp only [marked,route,e, Nat.zero_div]
    unfold turn
    split <;> omega
  | succ i =>
    let z := route S u i
    let t := turn S (i+1) (z.1/2/2) z.2 (z.1/2%2)
    have l : t < 2 := turn_lt _ _ _ _ _ (by omega)
    change (2*z.2+t)%2 = turn S (i+1) (z.1/2/2) ((2*z.2+t)/2) (z.1/2%2)
    rw [show (2*z.2+t)/2 = z.2 by omega]
    change (2*z.2+t)%2 = t
    omega

theorem back (S : Finset Label) (i x y : ℕ) :
    marked S i x y ↔ x = 2*(x/2) + turn S i (x/2) (y/2) (y%2) := by
  unfold marked turn
  split <;> omega

theorem intermediate (S : Finset Label) (u i : ℕ) :
    (route S u (i+1)).2/2 = (route S u i).2 := by
  simp only [route]
  have := turn_lt S (i+1) ((route S u i).1/2/2) (route S u i).2
    ((route S u i).1/2%2) (by omega)
  omega

theorem route_injective (S : Finset Label) (i : ℕ) :
    Function.Injective (fun u => route S u i) := by
  induction i with
  | zero =>
    intro u v e
    have h := congrArg (fun z : Cell => z.1/2) e
    exact (start S 0 u).symm.trans (h.trans (start S 0 v))
  | succ i ih =>
    intro u v e
    have a : (route S u i).1/2 = (route S v i).1/2 :=
      congrArg Prod.fst e
    have b : (route S u i).2 = (route S v i).2 :=
      (intermediate S u i).symm.trans ((congrArg (fun z : Cell => z.2/2) e).trans (intermediate S v i))
    have s := (back ..).mp (route_mark S u i)
    rw [a,b] at s
    exact ih (Prod.ext (s.trans ((back ..).mp (route_mark S v i)).symm) b)

theorem route_onto (S : Finset Label) (i x y : ℕ) (l : y < 2^i)
    (h : marked S i x y) : ∃ u, route S u i = (x,y) := by
  induction i generalizing x y with
  | zero =>
    have t : y = 0 := by simpa using l
    subst y
    exact ⟨x/2,Prod.ext ((back ..).mp h).symm rfl⟩
  | succ i ih =>
    let t := turn S i x (y/2/2) (y/2%2)
    have p : t < 2 := turn_lt _ _ _ _ _ (by omega)
    have e : (2*x+t)/2 = x := by omega
    have a : marked S i (2*x+t) (y/2) := by
      rw [back,e]
    rw [pow_succ] at l
    obtain ⟨u,w⟩ := ih _ _ (by omega : y/2 < 2^i) a
    refine ⟨u,?_⟩
    simp only [route,w,e]
    unfold marked at h
    rw [←h]
    congr 1
    omega

end
end EpsNets3D.Transversals.Grid
