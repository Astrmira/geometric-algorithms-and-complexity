module

public import EpsNetsAnalysis.Transversals.Packet.Digit

@[expose] public section

namespace EpsNets3D.Transversals.Packet
noncomputable section
open scoped Classical
open Finset

open Real Prob Switch Switch.Mark

variable {A B X L M Ω Ψ : Type} {k l m n : ℕ} {a b q η δ ξ : ℝ}


open Filter Topology Wire

structure Lens where
  a : ℝ
  b : ℝ
  c : ℝ
  d : ℝ

def Lens.eval (E : Lens) (x y : ℝ) :=
  1/64 - (E.a*x+E.b)^2 - (E.c*y+E.d)^2

def signed (p : Prop) (t : ℝ) := if p then t else -t

def fits (E : Lens) (x y : ℝ) (p : Prop) := 0 < signed p (E.eval x y)

def ellipse (w v : ℝ) : Lens := ⟨w,-1/8,1,-v⟩

theorem inside {w t v y : ℝ} (b : 0 < t) (g : 0 < w)
    (h : w^2+t^2*((v-y)^2*1) < w*t*(1/8)) :
    0 < (ellipse w v).eval t⁻¹ y := by
  unfold Lens.eval ellipse
  dsimp only
  field_simp
  nlinarith only [h,mul_pos b g]

theorem outside {w t v y : ℝ} (b : 0 < t) (g : 0 < w)
    (h : ¬ w^2+t^2*((v-y)^2*1) < w*t*(1/2)) :
    (ellipse w v).eval t⁻¹ y < 0 := by
  unfold Lens.eval ellipse
  dsimp only
  field_simp
  nlinarith only [h,mul_pos b g]

theorem digit_sign {G : Chip A} {C : Code A} (h : Fits C G) (x y z : A) :
    ∀ᶠ t in 𝓝[>] (0:ℝ), fits (ellipse (C.site z 0 t) (C.signal (G.move z) t))
      (C.base x t)⁻¹ (C.signal y t) (z ∈ G.hit x y) := by
  have f := h.active x y z 0 (f:=fun _ => 1/8) (g:=fun _ => 1)
    continuousAt_const (by norm_num) (by norm_num) continuousAt_const one_pos
  have g := h.active x y z 0 (f:=fun _ => 1/2) (g:=fun _ => 1)
    continuousAt_const (by norm_num) (by norm_num) continuousAt_const one_pos
  filter_upwards [f,g,(C.base_order x).pos,(C.site_order z 0).pos] with t u v m n
  unfold fits signed
  split
  next l => exact inside m n (u.mpr l)
  next l => exact neg_pos.mpr (outside m n (mt v.mp l))

theorem disjoint_input (C : Code A) (x y : A) :
    ∀ᶠ t in 𝓝[>] (0:ℝ), x ≠ y → (C.base x t)⁻¹ ≠ (C.base y t)⁻¹ := by
  filter_upwards [tiny_pos,mem_nhdsWithin_of_mem_nhds (gt_mem_nhds (zero_lt_one : (0:ℝ)<1))] with t p q
  intro n e
  have g := inv_injective e
  have a : C.level x=C.level y := (pow_right_strictAnti₀ p (show t < 1 from q)).injective g
  unfold Code.level at a
  exact n (C.height_inj (by omega))

theorem disjoint_output (C : Code A) (x y : A) :
    ∀ᶠ t in 𝓝[>] (0:ℝ), x ≠ y → C.signal x t ≠ C.signal y t := by
  by_cases e : x=y
  · exact Eventually.of_forall fun _ n => (n e).elim
  obtain ⟨i,h⟩ := mism_of_ne (C.word_inj.ne e)
  obtain ⟨_,_,b⟩ := C.signal_square h
  filter_upwards [b.pos] with t u
  intro _ w
  rw [w,sub_self] at u
  norm_num at u

variable [Fintype A] [Fintype Ω]

def FiniteCode (D : Roll A A Ω) :=
  ∃ (X Y : A → ℝ) (E : Ω → A → Lens), Function.Injective X ∧ Function.Injective Y ∧
    (∀ z i,0 < (E z i).a ∧ 0 < (E z i).c) ∧
    ∀ z x y i, fits (E z i) (X x) (Y y) (i ∈ (D.sheet z).hit x y)

theorem alphabet (D : Data A Ω ξ) : FiniteCode (word D.G) := by
  obtain ⟨P,p,g⟩ := D.code
  obtain ⟨C,h⟩ := p.codes
  have e := eventually_all.mpr fun z => eventually_all.mpr fun x => eventually_all.mpr fun y =>
    eventually_all.mpr fun i => digit_sign (h _ (g z)) x y i
  have a := eventually_all.mpr fun i => eventually_all.mpr (disjoint_input C i)
  have b := eventually_all.mpr fun i => eventually_all.mpr (disjoint_output C i)
  have c := eventually_all.mpr fun i => (C.site_order i 0).pos
  obtain ⟨t,r,v,w,u⟩ := (e.and (a.and (b.and c))).exists
  refine ⟨fun x => (C.base x t)⁻¹,fun y => C.signal y t,
    fun z i => ellipse (C.site i 0 t) (C.signal ((D.G.chip z).move i) t),
    ?_,?_,fun _ i => ⟨u i,one_pos⟩,r⟩
  · exact fun i j e => Classical.byContradiction fun n => v i j n e
  exact fun i j e => Classical.byContradiction fun n => w i j n e

end
end EpsNets3D.Transversals.Packet
