module

public import EpsNetsAnalysis.Transversals.Seven.Sites
public import EpsNetsAnalysis.Transversals.Slots.Square
public import EpsNetsAnalysis.Transversals.Slots.Two

@[expose] public section

namespace EpsNets3D.Transversals.Rank.Seven
noncomputable section
open scoped Classical
open Finset


open Nav
variable {d t n m : ℕ} {i j : Fin 7} {a b c : ℤ}


/-- 对每个 n，允许七组大小相差一。成本不到 3 的真分布仍满足所有截断约束。 -/
theorem obstruction (d : ℕ) (h : 7*(1+64*t^2) ≤ n) (c : Bool) :
    ∃ E,Law E ∧ Relax (Eucl (sites d n)) (t+1) c E ∧ E cost < 3 :=
  (layers h (copies d (by omega))).seven le_rfl c

theorem integer_degree (d : ℕ) (h : 7 ≤ n) (c : Bool) :
    IntegerFamily (sites d n) ∧ n ≤ 455 * level (Eucl (sites d n)) c ^ 2 := by
  refine ⟨integer d h,?_⟩
  let t := level (Eucl (sites d n)) c
  have p : 1 ≤ t := (level_spec ..).1
  by_contra! l
  have f : 7*(1+64*t^2) ≤ n := by
    change 455*t^2 < n at l
    nlinarith
  obtain ⟨E,u,w,m⟩ := obstruction d f c
  have g := failure w (by rw [(integer d h).size];simpa using m)
  change t+1 < t at g
  omega

theorem in_all_dimensions (s : 2 ≤ d) (h : 7 ≤ n) (c : Bool) :
    ∃ x : Fin n → Space d,IntegerFamily x ∧ n ≤ 455 * level (Eucl x) c ^ 2 := by
  obtain ⟨r,rfl⟩ := Nat.exists_eq_add_of_le s
  rw [add_comm]
  exact ⟨_,integer_degree r h c⟩

theorem small_witness (c : Bool) :
    ∃ (x : Fin 336 → Space 2) (E : Exp (Fin 336)), IntegerFamily x ∧ Law E ∧
      Relax (Eucl x) 3 c E ∧ E cost=419895/141059 ∧ E cost<3 := by
  obtain ⟨E,p,v,t⟩ := exact_three (layers (by decide) (copies 0 (n:=336) (by decide))) c
  exact ⟨_,E,integer _ (by decide),p,v,t,by rw [t];norm_num⟩

theorem large_witness (c : Bool) :
    ∃ (x : Fin 1820 → Space 2) (E : Exp (Fin 1820)), IntegerFamily x ∧ Law E ∧
      Relax (Eucl x) 6 c E ∧ E cost<2956/1000 := by
  obtain ⟨E,p,v,t⟩ := exact_six (layers (by decide) (copies 0 (n:=1820) (by decide))) c
  exact ⟨_,E,integer _ (by decide),p,v,t⟩

end
end EpsNets3D.Transversals.Rank.Seven
