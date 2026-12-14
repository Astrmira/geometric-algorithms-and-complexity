module

public import EpsNetsAnalysis.Transversals.Remaining.SinkSum

@[expose] public section
namespace EpsNets3D.Transversals.Choice
open Finset Stars
open scoped Classical
noncomputable section

variable {I : Type} [Fintype I] {C : Finset I} {A B : I → Graph I} {d : Stars.Task I}

abbrev Oracle (I : Type) := (I → Graph I) → I → Graph I

def Reply (d : Stars.Task I) (C : Finset I) (F : Oracle I) :=
  ∀ A u, d.row u (F A u) ∧ ∀ S, d.row u S →
    points d C (change A u S) + 5*(F A u).card ≤
    points d C (change A u (F A u)) + 5*S.card

def Raises (d : Stars.Task I) (C : Finset I) (F : Oracle I) (A : I → Graph I) (u : I) :=
  points d C A + 5*(F A u).card < points d C (change A u (F A u)) + 5*(A u).card

def search (d : Stars.Task I) (C : Finset I) (F : Oracle I) (A : I → Graph I) :
    ℕ → I → Graph I
  | 0 => A
  | n+1 =>
    if h : ∃ u ∈ C, Raises d C F A u then
      let u := Classical.choose h
      search d C F (change A u (F A u)) n
    else A

def fuel (d : Stars.Task I) (C : Finset I) (A : I → Graph I) :=
  4*Fintype.card I - points d C A + 5 * fee C A

theorem points_cap (d : Stars.Task I) (C : Finset I) (A : I → Graph I) :
    points d C A ≤ 4*Fintype.card I := by
  simpa [points,mul_comm] using sum_le_sum (s:=univ) (fun v _ => value_le (count d C A v))

theorem fuel_cap (h : Valid d C A) :
    fuel d C A ≤ (4+5*d.U.card)*Fintype.card I := by
  have b : fee C A ≤ Fintype.card I * d.U.card := by
    have u := sum_le_sum (s:=C) (fun v m => card_le_card ((h v m).1.trans (inc_sub _ _)))
    rw [sum_const,smul_eq_mul] at u
    exact u.trans (Nat.mul_le_mul_right _ (card_le_univ _))
  unfold fuel
  rw [add_mul,mul_assoc,mul_comm d.U.card]
  omega

variable {F : Oracle I} {u : I}

theorem Raises.down (m : u ∈ C) (h : Raises d C F A u) :
    fuel d C (change A u (F A u)) < fuel d C A := by
  have q := change_sum (A:=A) (S:=F A u) (f:=fun _ S => S.card) m
  have c := points_cap d C (change A u (F A u))
  unfold Raises at h
  unfold fuel fee
  omega

theorem Reply.quiet (r : Reply d C F) (h : ¬∃ u ∈ C, Raises d C F A u) : NoGain d C A := by
  intro u m S s
  have k := (r A u).2 S s
  have t : ¬Raises d C F A u := fun a => h ⟨u,m,a⟩
  unfold Raises at t
  omega

theorem Reply.done (r : Reply d C F) (h : Valid d C A) {n : ℕ} (p : fuel d C A ≤ n) :
    Valid d C (search d C F A n) ∧ NoGain d C (search d C F A n) := by
  induction n generalizing A with
  | zero =>
    rw [search]
    refine ⟨h,r.quiet ?_⟩
    rintro ⟨u,m,q⟩
    have e := Raises.down m q
    omega
  | succ n ih =>
    rw [search]
    split
    next g =>
      have q := Classical.choose_spec g
      have e := Raises.down q.1 q.2
      exact ih (h.change (r A _).1) (by omega)
    next g => exact ⟨h,r.quiet g⟩

def full (d : Stars.Task I) (C : Finset I) (F : Oracle I) :=
  search d C F (incident d.U) ((4+5*d.U.card)*Fintype.card I)

theorem Reply.finish (r : Reply d C F) : Valid d C (full d C F) ∧ NoGain d C (full d C F) :=
  have v : Valid d C (incident d.U) := fun _ _ => ⟨Subset.refl _,d.full _⟩
  r.done v (fuel_cap v)

end
end EpsNets3D.Transversals.Choice
