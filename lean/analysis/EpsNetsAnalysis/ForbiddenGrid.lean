module

public import EpsNetsAnalysis.Gather

@[expose] public section

namespace EpsNets3D.DenseGrid
noncomputable section
open scoped Classical
open Finset

open BinaryGrid


theorem Realizes.pull {d h : ℕ} {S : Finset Cell} {E : Finset Label}
    {x : Label → Plane} {F : Cell → Oval} (r : Realizes d S E x F) (sub : Induced h d S E)
    (Q : Oval → Prop) (hQ : ∀ q ∈ S, Q (F q)) :
    ∃ y G, Realizes h (cells h) ∅ y G ∧ ∀ q ∈ cells h, Q (G q) := by
  obtain ⟨e,g,_,_,he,hg,eq⟩ := sub
  refine ⟨x ∘ g,F ∘ e,?_,fun q hq => hQ _ (he _ hq)⟩
  intro q hq z hz _
  exact (eq q hq z hz).symm.trans (r _ (he q hq) _ (hg z hz).1 (hg z hz).2)

/-- 只在两个端层的偶数块取端点。每一对端点都由一个不同的格标连接。 -/
theorem anchor_fraction {d : ℕ} (hd : 1 ≤ d) {x : Label → Plane} {F : Cell → Oval}
    (r : Realizes d (cells d) ∅ x F) (fat : ∀ q ∈ cells d, (F q).isTwoFat) :
    ∃ p : Plane, 4^d ≤ 2^14 * ((cells d).filter fun q => (F q).contains p).card := by
  obtain _|n := d
  · omega
  let X := fun i : Fin (2^n) => x (0,i.val,0)
  let Y := fun j : Fin (2^n) => x (n+1,0,j.val)
  let f := fun i j : Fin (2^n) => (2*i.val,2*j.val)
  have mem (i j : Fin (2^n)) : f i j ∈ cells (n+1) := digit_mem le_rfl i j
  have hx (i j : Fin (2^n)) : (F (f i j)).contains (X i) := by
    have h : (0,i.val,0) ∈ labels (n+1) := by simp [i.isLt]
    exact (r _ (mem i j) _ h (by simp)).mp
      (by simp [hit,f,Nat.div_eq_of_lt (mem_cells.mp (mem i j)).2])
  have hy (i j : Fin (2^n)) : (F (f i j)).contains (Y j) := by
    have h : (n+1,0,j.val) ∈ labels (n+1) := by simp [j.isLt]
    exact (r _ (mem i j) _ h (by simp)).mp
      (by simp [hit,f,Nat.div_eq_of_lt (mem_cells.mp (mem i j)).1])
  obtain ⟨p,l⟩ := gather X Y (fun i j => F (f i j)) hx hy (fun i j => fat _ (mem i j))
  rw [Fintype.card_fin,← pow_mul,Nat.mul_comm n 2,pow_mul] at l
  refine ⟨p,?_⟩
  have c : (univ.filter (fun z : Fin (2^n) × Fin (2^n) =>
      (F (f z.1 z.2)).contains p)).card ≤ ((cells (n+1)).filter fun q => (F q).contains p).card := by
    apply card_le_card_of_injOn (fun z => f z.1 z.2)
    · exact fun z hz => mem_filter.mpr ⟨mem _ _,(mem_filter.mp hz).2⟩
    intro u _ v _ e
    exact Prod.ext (Fin.ext (Nat.eq_of_mul_eq_mul_left (by decide : 0 < 2) (Prod.mk.inj e).1))
      (Fin.ext (Nat.eq_of_mul_eq_mul_left (by decide : 0 < 2) (Prod.mk.inj e).2))
  rw [pow_succ]
  change 4^n ≤ _ at l
  linarith only [l,c,Nat.zero_le (((cells (n+1)).filter fun q => (F q).contains p).card)]

/-- 固定的有限禁表。代表点完全自由，允许不同标签先验上落在同一点。 -/
theorem no_two_fat :
    ∃ d : ℕ, 1 ≤ d ∧ ∀ (x : Label → Plane) (F : Cell → Oval),
      Realizes d (cells d) ∅ x F → (∀ q ∈ cells d, (F q).isTwoFat) → False := by
  obtain ⟨h,hh,no⟩ := no_pole
  let d := C h*(14+1)
  have hd : 1 ≤ d := Nat.succ_le_of_lt (by unfold d C; positivity)
  refine ⟨d,hd,?_⟩
  intro x F rep fat
  obtain ⟨p,e⟩ := anchor_fraction hd rep fat
  let T := (cells d).filter fun q => (F q).contains p
  have a := dyadic_density hh (empty_subset (labels d)) (filter_subset _ _ : T ⊆ cells d)
    e (by exact le_rfl) (by simp)
  have b : Realizes d T ∅ x F := fun q hq => rep q (mem_filter.mp hq).1
  obtain ⟨y,G,r,t⟩ := b.pull a (fun E => E.contains p) (fun q hq => (mem_filter.mp hq).2)
  exact no y G p r t

/-- 区间端点均允许相等，纵横比采用水平半轴除以竖直半轴。 -/
def OneBucket (d : ℕ) (S : Finset Cell) (E : Finset Label) :=
  ∃ (s : ℝ) (x : Label → Plane) (F : Cell → Oval), 0 < s ∧ Realizes d S E x F ∧
    ∀ q ∈ S, s*(F q).b ≤ (F q).a ∧ (F q).a ≤ (2*s)*(F q).b

theorem forbidden :
    ∃ h : ℕ, 1 ≤ h ∧ ∀ {d S E}, Induced h d S E → ¬ OneBucket d S E := by
  obtain ⟨h,hh,no⟩ := no_two_fat
  refine ⟨h,hh,?_⟩
  rintro d S E sub ⟨s,x,F,hs,r,b⟩
  obtain ⟨y,G,t,k⟩ := r.pull sub (fun F => s*F.b ≤ F.a ∧ F.a ≤ (2*s)*F.b) b
  have e (q) (hq : q ∈ cells h) := scaleEllY_isTwoFat_and_iff s hs (G q) (k q hq).1 (k q hq).2
  apply no (fun i => ((y i).1,s*(y i).2)) (scaleEllY s hs ∘ G) _ (fun q hq => (e q hq).1)
  exact fun q hq z hz he => (t q hq z hz he).trans ((e q hq).2.1 _).symm

end
end EpsNets3D.DenseGrid
