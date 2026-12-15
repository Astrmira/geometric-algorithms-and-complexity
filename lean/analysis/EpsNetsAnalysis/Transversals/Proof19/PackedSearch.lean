module

public import EpsNetsAnalysis.Transversals.Proof19.PackedWeight

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Packing
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {n i j t a h : ℕ} {S : Finset ℕ} {e : List ℕ} {G : List (List ℕ)}

def mask (n : ℕ) (D : List ℕ) : List ℕ → ℕ
  | [] => 0
  | i::e => if D.contains i then ones n else column n i ||| mask n D e

def allRows (n : ℕ) (D : List ℕ) (t : ℕ) : List (List ℕ) → ℕ
  | [] => sparse n t
  | e::G => mask n D e &&& allRows n D t G

def pass (n : ℕ) (G : List (List ℕ)) : ℕ → List ℕ → ℕ → Bool
  | 0, D,t => allRows n D t G == 0
  | m+1,D,t => pass n G m D t &&
      (t == 0 || pass n G m ((n+m)::D) (t-1))

def Hits (S : Finset ℕ) (G : List (List ℕ)) := ∀ e ∈ G, ∃ i ∈ e, i ∈ S

variable {D : List ℕ}

theorem clause (u : i ∈ e) (v : i ∈ S) (l : i < n ∨ i ∈ D) :
    (mask n D e).testBit (encode S n) = true := by
  induction e with
  | nil => simp at u
  | cons j e ih =>
    rw [mask]
    split
    · exact full ..
    next b =>
      rw [Nat.testBit_or,Bool.or_eq_true]
      rcases List.mem_cons.mp u with rfl|r
      · exact .inl (lit (l.resolve_right (by simpa using b)) v)
      exact .inr (ih r)

theorem hit (u : Hits S G) (v : ∀ i ∈ S, i < n ∨ i ∈ D) (b : small S n ≤ t) :
    (allRows n D t G).testBit (encode S n) = true := by
  induction G with
  | nil => rw [allRows];exact cheap b
  | cons e G ih =>
    obtain ⟨i,a,l⟩ := u e (by simp)
    rw [allRows,Nat.testBit_and,clause a l (v i l),ih (fun _ e => u _ (List.mem_cons_of_mem _ e))]
    rfl

theorem ruled (u : Hits S G) (v : ∀ i ∈ S, i < n+h ∨ i ∈ D) (b : small S (n+h) ≤ t)
    (r : pass n G h D t = true) : False := by
  induction h generalizing D t with
  | zero =>
    rw [pass,beq_iff_eq] at r
    have a := hit (D:=D) u v b
    rw [Nat.add_zero,r] at a
    simp at a
  | succ h ih =>
    rw [pass,Bool.and_eq_true] at r
    rw [← Nat.add_assoc,count_insert] at b
    by_cases z : n+h ∈ S
    · rw [ite_eq_left z] at b
      have a : pass n G h ((n+h) :: D) (t-1) = true :=
        (Bool.or_eq_true _ _ |>.mp r.2).resolve_left (by simp;omega)
      apply ih _ (by omega) a
      intro i s
      rcases v i s with y|y
      · simp only [List.mem_cons]; omega
      exact .inr (List.mem_cons_of_mem _ y)
    rw [ite_eq_right z] at b
    apply ih _ b r.1
    intro i s
    have y : i ≠ n+h := fun e => z (e ▸ s)
    exact (v i s).imp_left (fun _ => by omega)

end
end EpsNets3D.Transversals.Hard.Packing
